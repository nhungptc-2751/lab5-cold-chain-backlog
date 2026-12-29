// Sinh các file Markdown ở gốc repo, báo cáo HTML và biểu đồ burndown từ backlog.
// Dùng: node skills/swp-scoring/scripts/generate-documents.mjs
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { loadBacklog, validate, HOURS_PER_SWP, MAX_LEAF_SWP } from "./load-backlog.mjs";
import { burndownSvg, markdownTables, sampleLeaves } from "./document-tables.mjs";

const repo = new URL("../../../", import.meta.url);
const templates = new URL("../templates/", import.meta.url);
const reportDir = new URL("swp-report/", repo);

const backlog = loadBacklog();
const problems = validate(backlog);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}

const tables = markdownTables(backlog);
const notes = JSON.parse(readFileSync(new URL("notes.json", templates), "utf8"));

// {#I24.1} → #92 · {{table:x}} · {{value:x}} · {{why:EP01}} · {{status:Blocked}}
function render(text) {
  let out = text;
  for (let pass = 0; pass < 3; pass++) {
    out = out
      .replace(/\{\{(publish|review|repoUrl|projectUrl|incognito)\}\}/g, (_, k) => must(notes.fill[k], k))
      .replace(/\{\{table:(\w+)\}\}/g, (_, k) => must(tables[k], k))
      .replace(/\{\{value:(\w+)\}\}/g, (_, k) => must(tables.values[k], k))
      .replace(/\{\{why:(\w+)\}\}/g, (_, k) => must(notes.why[k], k))
      .replace(/\{\{status:([\w ]+)\}\}/g, (_, k) => must(notes.status[k], k));
  }
  return out.replace(/\{#([\w.]+)\}/g, (_, k) => `#${must(backlog.byKey.get(k), k).number}`);
}

function must(value, key) {
  if (value === undefined) throw new Error(`Không có dữ liệu cho "${key}"`);
  return value;
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

function htmlReport() {
  const samples = new Set(sampleLeaves(backlog));
  const v = tables.values;
  const rows = backlog.leaves.map((l) => `<tr class="${samples.has(l) ? "sample" : ""}"><td>#${l.number}</td><td>${esc(l.title)}${l.constraint ? ' <span class="law">giờ lái 2024</span>' : ""}</td><td>#${l.epic.number}</td><td>${l.type}</td><td>${l.scope}</td><td>${l.complexity}</td><td>${l.skillSwp}</td><td><b>${l.swp}</b></td><td>${l.hours}</td></tr>`).join("\n");
  return `<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Báo cáo chấm SWP</title>
<style>
body{font:15px/1.6 system-ui,sans-serif;color:#1f2328;background:#fff;max-width:1100px;margin:0 auto;padding:32px 20px}
h1{font-size:26px;margin:0 0 8px}h2{font-size:19px;margin:36px 0 8px}
.note{background:#fff8e1;border:1px solid #e6c65c;padding:12px 16px;border-radius:6px}
.scroll{overflow-x:auto}table{border-collapse:collapse;width:100%}th,td{border-bottom:1px solid #d8dee4;padding:7px 10px;text-align:left;vertical-align:top}
th{background:#f6f8fa}td:nth-child(n+5){text-align:right;font-variant-numeric:tabular-nums}
.sample{background:#eef4ff}.law{background:#fde7e4;color:#8c1d18;border-radius:4px;padding:1px 6px;font-size:12px;white-space:nowrap}
</style></head><body>
<h1>Báo cáo chấm SWP</h1>
<p>${v.leaves} hạng mục · <b>${v.swp} SWP</b> · <b>${v.hours} giờ</b> (${v.md} MD). Dự án giả định, không có dữ liệu thật.</p>
<p class="note">Báo cáo do skill tự viết <code>skills/swp-scoring</code> xuất ra, dùng tạm vì chưa có skill chấm SWP chính thức của khóa học.</p>
<h2>Cách chấm</h2>
<p>SWP = Scope (1–4) × Complexity (1–3). Trần mỗi hạng mục là ${MAX_LEAF_SWP}; vượt trần thì tách. Giờ = SWP × hệ số: ${Object.entries(HOURS_PER_SWP).map(([k, x]) => `${k} ${String(x).replace(".", ",")}`).join(" · ")}.</p>
<h2>Kết quả từng hạng mục</h2>
<p>Dòng nền xanh là mẫu được chọn để kiểm lại. “Skill” là điểm chấm lần đầu, “Chốt” là điểm sau khi kiểm.</p>
<div class="scroll"><table><thead><tr><th>#</th><th>Hạng mục</th><th>Epic</th><th>Loại</th><th>Scope</th><th>Complexity</th><th>Skill</th><th>Chốt</th><th>Giờ</th></tr></thead><tbody>
${rows}
</tbody></table></div></body></html>
`;
}

mkdirSync(reportDir, { recursive: true });
writeFileSync(new URL("index.html", reportDir), htmlReport());
writeFileSync(new URL("burndown-sprint-1.svg", reportDir), burndownSvg(backlog));
for (const file of readdirSync(templates).filter((f) => f.endsWith(".md"))) {
  writeFileSync(new URL(file, repo), render(readFileSync(new URL(file, templates), "utf8")));
  console.log("đã sinh", file);
}
console.log(tables.values);
