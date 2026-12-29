// Nội dung và nhãn của từng issue. Tự đủ nghĩa vì spec LAB-4 nằm ở repo riêng tư.
import { leavesOf, sum } from "./load-backlog.mjs";

const total = (list) => `**Tổng: ${sum(list, "swp")} SWP · ${String(sum(list, "hours")).replace(".", ",")} giờ** (cộng từ các hạng mục con, không điền vào trường của issue này để tránh cộng hai lần)`;
const list = (items) => items.map((x) => `- #${x.number} ${x.title}`).join("\n");

function leafBody(l, byKey) {
  const deps = (l.deps ?? []).map((k) => byKey.get(k));
  return [
    `**Spec:** ${l.spec}`,
    `**Loại:** ${l.type} · **SWP:** ${l.finalScope} × ${l.finalComplexity} = ${l.swp} · **Giờ:** ${String(l.hours).replace(".", ",")}`,
    "## Tiêu chí hoàn thành",
    l.accept.map((a) => `- [${l.status === "Done" ? "x" : " "}] ${a}`).join("\n"),
    deps.length ? `## Cần xong trước\n\n${list(deps)}` : "",
    l.constraint ? "> Thuộc ràng buộc giới hạn giờ lái xe tải 2024 (改善基準告示)." : "",
    "_Dự án giả định cho mục đích học tập. Người làm và tiến độ là mô phỏng._",
  ].filter(Boolean).join("\n\n");
}

export function issueSpecs({ epics, issues, leaves, byKey }) {
  const lawLabel = (x) => (x.constraint || x.epic?.constraint ? ["driver-hours-2024"] : []);
  const specs = [
    ...epics.map((e) => ({
      node: e, labels: ["epic", ...lawLabel(e)], parent: null,
      body: [e.goal, "## Issue", list(e.issues), total(leavesOf(e, leaves))].join("\n\n"),
    })),
    ...issues.map((i) => ({
      node: i, labels: ["issue", ...lawLabel(i)], parent: i.epic,
      body: i.children ? [`**Spec:** ${i.spec}`, "## Sub-issue", list(i.children), total(i.children)].join("\n\n") : leafBody(i, byKey),
    })),
    ...leaves.filter((l) => l.parentIssue).map((l) => ({
      node: l, labels: ["sub-issue", ...lawLabel(l)], parent: l.parentIssue, body: leafBody(l, byKey),
    })),
  ];
  return specs.sort((a, b) => a.node.number - b.node.number);
}

// Trạng thái của issue cha suy ra từ các hạng mục con.
export function statusOf(node, leaves) {
  if (node.status) return node.status;
  const states = leavesOf(node, leaves).map((l) => l.status);
  if (states.every((s) => s === "Done")) return "Done";
  if (states.some((s) => !["Todo", "Backlog"].includes(s))) return "In Progress";
  return states.includes("Todo") ? "Todo" : "Backlog";
}
