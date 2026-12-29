// Nạp backlog, chấm SWP, quy ra giờ, gán số # theo thứ tự tạo issue trên GitHub.
import { existsSync, readFileSync } from "node:fs";
import { epics01to06 } from "../data/backlog-epics-01-to-06.mjs";
import { epics07to11 } from "../data/backlog-epics-07-to-11.mjs";

export const HOURS_PER_SWP = { DB: 2.5, BE: 3, FE: 3, QA: 2, BA: 2 };
export const MAX_LEAF_SWP = 8;
export const SPRINTS = [
  ["2027-01-04", "2027-01-15"], ["2027-01-18", "2027-01-29"], ["2027-02-01", "2027-02-12"],
  ["2027-02-15", "2027-02-26"], ["2027-03-01", "2027-03-12"], ["2027-03-15", "2027-03-26"],
].map(([start, end], i) => ({ number: i + 1, name: `Sprint ${i + 1}`, start, end }));

const root = new URL("../data/", import.meta.url);
const readJson = (name, fallback) => {
  const url = new URL(name, root);
  return existsSync(url) ? JSON.parse(readFileSync(url, "utf8")) : fallback;
};

// reviewed-scores.json: { "I24.1": { "scope": 2, "complexity": 3, "reason": "..." } }
const reviewed = readJson("reviewed-scores.json", {});

export function loadBacklog() {
  const epics = [...epics01to06, ...epics07to11];
  const issues = [];
  const leaves = [];
  for (const epic of epics) {
    for (const issue of epic.issues) {
      issue.epic = epic;
      issues.push(issue);
      const parts = issue.children ?? [issue];
      for (const item of parts) {
        item.epic = epic;
        if (issue.children) item.parentIssue = issue;
        scoreLeaf(item);
        leaves.push(item);
      }
    }
  }
  assignNumbers(epics, issues, leaves);
  return { epics, issues, leaves, byKey: new Map([...epics, ...issues, ...leaves].map((x) => [x.key, x])) };
}

function scoreLeaf(item) {
  item.skillSwp = item.scope * item.complexity;
  const final = reviewed[item.key] ?? { scope: item.scope, complexity: item.complexity };
  item.finalScope = final.scope;
  item.finalComplexity = final.complexity;
  item.reviewReason = final.reason ?? null;
  item.swp = final.scope * final.complexity;
  item.hours = item.swp * HOURS_PER_SWP[item.type];
  item.status = item.day ? "Done" : item.state ?? (item.sprint === 2 ? "Todo" : "Backlog");
  if (item.epic.constraint) item.constraint = true;
}

// Epic trước, rồi issue, rồi sub-issue: repo mới tạo thì số # đúng bằng thứ tự này.
function assignNumbers(epics, issues, leaves) {
  let n = 0;
  for (const e of epics) e.number = ++n;
  for (const i of issues) i.number = ++n;
  for (const l of leaves) if (l.parentIssue) l.number = ++n;
}

export const sum = (list, field) => list.reduce((total, x) => total + x[field], 0);
export const leavesOf = (node, leaves) =>
  leaves.filter((l) => l.epic === node || l.parentIssue === node || l === node);

export function validate({ leaves, byKey }) {
  const problems = [];
  for (const l of leaves) {
    if (l.swp > MAX_LEAF_SWP) problems.push(`${l.key}: SWP ${l.swp} vượt ${MAX_LEAF_SWP}, phải tách`);
    if (l.accept.length < 2) problems.push(`${l.key}: thiếu tiêu chí hoàn thành`);
    for (const dep of l.deps ?? []) {
      const target = byKey.get(dep);
      if (!target) { problems.push(`${l.key}: phụ thuộc ${dep} không tồn tại`); continue; }
      const last = Math.max(...leavesOf(target, leaves).map((x) => x.sprint));
      if (last > l.sprint) problems.push(`${l.key} (S${l.sprint}) xếp trước phụ thuộc ${dep} (S${last})`);
    }
  }
  return problems;
}
