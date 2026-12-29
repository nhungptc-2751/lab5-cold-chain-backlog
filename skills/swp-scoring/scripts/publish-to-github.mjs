// Ghi backlog lên GitHub: issue, sub-issue, Project và các trường SWP, giờ, trạng thái, Iteration.
// Chạy thử (không ghi gì): node publish-to-github.mjs --repo <owner>/<repo> --title "<tên Project>"
// Ghi thật: thêm --apply. Bị ngắt giữa chừng thì chạy lại đúng lệnh cũ, phần đã ghi được giữ nguyên.
import { execFileSync } from "node:child_process";
import { loadBacklog, SPRINTS, validate } from "./load-backlog.mjs";
import { issueSpecs, statusOf } from "./issue-bodies.mjs";

const arg = (name) => process.argv[process.argv.indexOf(name) + 1];
const [owner, repo] = (process.argv.includes("--repo") ? arg("--repo") : "").split("/");
const title = process.argv.includes("--title") ? arg("--title") : null;
const apply = process.argv.includes("--apply");
if (!owner || !repo || !title) throw new Error("Cần --repo <owner>/<repo> và --title <tên Project>");

const backlog = loadBacklog();
const problems = validate(backlog);
if (problems.length) throw new Error(problems.join("\n"));
const specs = issueSpecs(backlog);

const STATUSES = [["Backlog", "GRAY"], ["Todo", "BLUE"], ["In Progress", "YELLOW"], ["In Review", "PURPLE"], ["Blocked", "RED"], ["Done", "GREEN"]];
const PEOPLE = [...new Set(backlog.leaves.map((l) => l.who))].sort();
const LABELS = { epic: "5319e7", issue: "0e8a16", "sub-issue": "c2e0c6", "driver-hours-2024": "b60205" };

const pause = (ms) => new Promise((r) => setTimeout(r, ms));
const gh = (args, input) => execFileSync("gh", args, { input, encoding: "utf8", maxBuffer: 1 << 26 });
const gql = (query, variables = {}) => {
  const out = JSON.parse(gh(["api", "graphql", "--input", "-"], JSON.stringify({ query, variables })));
  if (out.errors) throw new Error(JSON.stringify(out.errors));
  return out.data;
};
const rest = (method, path, body) => JSON.parse(gh(["api", "-X", method, `repos/${owner}/${repo}/${path}`, "--input", "-"], JSON.stringify(body)));

if (!apply) {
  console.log(`Chạy thử: ${specs.length} issue, ${PEOPLE.length} người giả định (${PEOPLE.join(", ")})`);
  for (const s of specs) console.log(`#${s.node.number} [${s.labels.join(", ")}] ${statusOf(s.node, backlog.leaves)} ${s.node.title}`);
  process.exit(0);
}

const repoId = gql("query($o:String!,$r:String!){repository(owner:$o,name:$r){id}}", { o: owner, r: repo }).repository.id;
await createIssues();
// Issue chỉ cần quyền repo; phần Project cần thêm quyền project.
if (!/scopes:.*'project'/i.test(gh(["auth", "status"]))) throw new Error("Thiếu quyền project. Chạy: gh auth refresh -s project");
const project = ensureProject();
gql("mutation($p:ID!){updateProjectV2(input:{projectId:$p,public:true}){clientMutationId}}", { p: project.id });
const fields = ensureFields(project.id);
await fillProject();
console.log("Xong:", project.url);

async function createIssues() {
  for (const [name, color] of Object.entries(LABELS)) gh(["label", "create", name, "--color", color, "--force", "--repo", `${owner}/${repo}`]);
  const existing = new Map(JSON.parse(gh(["issue", "list", "--repo", `${owner}/${repo}`, "--state", "all", "--limit", "500", "--json", "number,title,id,body,state"])).map((i) => [i.number, i]));
  for (const s of specs) {
    const { number, title: name } = s.node;
    const found = existing.get(number);
    if (found) {
      if (found.title !== name) throw new Error(`#${number} đang là "${found.title}", không phải "${name}". Repo phải mới tạo, chưa có issue nào.`);
      s.nodeId = found.id;
      const state = statusOf(s.node, backlog.leaves) === "Done" ? "closed" : "open";
      if (found.state.toLowerCase() !== state || found.body.replace(/\r\n/g, "\n") !== s.body) rest("PATCH", `issues/${number}`, { body: s.body, labels: s.labels, state });
      continue;
    }
    const created = rest("POST", "issues", { title: name, body: s.body, labels: s.labels });
    if (created.number !== number) throw new Error(`Chờ #${number} nhưng GitHub cấp #${created.number}. Dừng để số trong tài liệu không bị sai.`);
    s.nodeId = created.node_id;
    console.log("đã tạo", `#${number}`);
    await pause(1500); // tránh giới hạn tạo nội dung của GitHub
  }
  const idOf = new Map(specs.map((s) => [s.node, s.nodeId]));
  const linked = new Set(gqlAllIssues().filter((i) => i.parent).map((i) => i.number));
  for (const s of specs) {
    if (s.parent && !linked.has(s.node.number)) {
      gql("mutation($p:ID!,$c:ID!){addSubIssue(input:{issueId:$p,subIssueId:$c}){issue{id}}}", { p: idOf.get(s.parent), c: s.nodeId });
      await pause(400);
    }
    if (!existing.has(s.node.number) && statusOf(s.node, backlog.leaves) === "Done") rest("PATCH", `issues/${s.node.number}`, { state: "closed", state_reason: "completed" });
  }
}

function gqlAllIssues() {
  const all = [];
  let after = null;
  do {
    const page = gql("query($o:String!,$r:String!,$a:String){repository(owner:$o,name:$r){issues(first:100,after:$a){pageInfo{hasNextPage endCursor} nodes{number parent{number}}}}}", { o: owner, r: repo, a: after }).repository.issues;
    all.push(...page.nodes);
    after = page.pageInfo.hasNextPage ? page.pageInfo.endCursor : null;
  } while (after);
  return all;
}

function ensureProject() {
  const user = gql("query($o:String!){user(login:$o){id projectsV2(first:100){nodes{id title url}}}}", { o: owner }).user;
  const found = user.projectsV2.nodes.find((p) => p.title === title);
  if (found) return found;
  return gql("mutation($o:ID!,$t:String!,$r:ID!){createProjectV2(input:{ownerId:$o,title:$t,repositoryId:$r}){projectV2{id title url}}}", { o: user.id, t: title, r: repoId }).createProjectV2.projectV2;
}

function readFields(projectId) {
  const nodes = gql(`query($p:ID!){node(id:$p){... on ProjectV2{fields(first:50){nodes{
    ... on ProjectV2FieldCommon{id name}
    ... on ProjectV2SingleSelectField{options{id name}}
    ... on ProjectV2IterationField{configuration{iterations{id title} completedIterations{id title}}}}}}}}`, { p: projectId }).node.fields.nodes;
  return new Map(nodes.map((f) => [f.name, f]));
}

function ensureFields(projectId) {
  const have = readFields(projectId);
  const option = ([name, color]) => ({ name, color, description: "" });
  const create = (input) => gql("mutation($i:CreateProjectV2FieldInput!){createProjectV2Field(input:$i){clientMutationId}}", { i: { projectId, ...input } });
  if (have.get("Status").options.length !== STATUSES.length) {
    gql("mutation($i:UpdateProjectV2FieldInput!){updateProjectV2Field(input:$i){clientMutationId}}", { i: { fieldId: have.get("Status").id, singleSelectOptions: STATUSES.map(option) } });
  }
  if (!have.has("SWP")) create({ name: "SWP", dataType: "NUMBER" });
  if (!have.has("Giờ ước lượng")) create({ name: "Giờ ước lượng", dataType: "NUMBER" });
  if (!have.has("Người làm (giả định)")) create({ name: "Người làm (giả định)", dataType: "SINGLE_SELECT", singleSelectOptions: PEOPLE.map((p) => option([p, "GRAY"])) });
  if (!have.has("Iteration")) create({
    name: "Iteration", dataType: "ITERATION",
    iterationConfiguration: { startDate: SPRINTS[0].start, duration: 14, iterations: SPRINTS.map((s) => ({ title: s.name, startDate: s.start, duration: 14 })) },
  });
  return readFields(projectId);
}

async function fillProject() {
  const pick = (field, name) => fields.get(field).options.find((o) => o.name === name).id;
  const { iterations, completedIterations } = fields.get("Iteration").configuration;
  const sprintId = (n) => [...iterations, ...completedIterations].find((i) => i.title === `Sprint ${n}`).id;
  for (const s of specs) {
    const l = s.node;
    // Thêm lại một issue đã có trong Project thì GitHub trả về đúng item cũ.
    const item = gql("mutation($p:ID!,$c:ID!){addProjectV2ItemById(input:{projectId:$p,contentId:$c}){item{id}}}", { p: project.id, c: s.nodeId }).addProjectV2ItemById.item.id;
    const values = [["Status", { singleSelectOptionId: pick("Status", statusOf(l, backlog.leaves)) }]];
    if (l.swp) {
      values.push(["SWP", { number: l.swp }], ["Giờ ước lượng", { number: l.hours }],
        ["Người làm (giả định)", { singleSelectOptionId: pick("Người làm (giả định)", l.who) }], ["Iteration", { iterationId: sprintId(l.sprint) }]);
    }
    const parts = values.map(([field, value], i) => `f${i}: updateProjectV2ItemFieldValue(input:{projectId:$p,itemId:$i,fieldId:"${fields.get(field).id}",value:$v${i}}){clientMutationId}`);
    const vars = Object.fromEntries(values.map(([, v], i) => [`v${i}`, v]));
    gql(`mutation($p:ID!,$i:ID!,${values.map((_, i) => `$v${i}:ProjectV2FieldValue!`).join(",")}){${parts.join(" ")}}`, { p: project.id, i: item, ...vars });
    console.log("đã ghi vào Project", `#${l.number}`);
    await pause(400);
  }
}
