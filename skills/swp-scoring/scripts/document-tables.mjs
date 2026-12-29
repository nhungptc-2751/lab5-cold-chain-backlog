// Các bảng và biểu đồ sinh từ backlog, dùng cho cả Markdown và HTML.
import { SPRINTS, leavesOf, sum } from "./load-backlog.mjs";

const n1 = (x) => String(Math.round(x * 10) / 10).replace(".", ",");
export const signed = (x) => (x > 0 ? `+${n1(x)}` : n1(x).replace("-", "−"));
const table = (head, rows) =>
  [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");

export function sampleLeaves({ epics, leaves }) {
  const top = epics.map((e) => leavesOf(e, leaves).reduce((a, x) => (x.skillSwp > a.skillSwp ? x : a)));
  const low = leaves.filter((l) => !top.includes(l)).sort((a, b) => a.skillSwp - b.skillSwp).slice(0, 3);
  return [...top, ...low];
}

export function burndown({ leaves }) {
  const sprint = leaves.filter((l) => l.sprint === 1);
  const total = sum(sprint, "swp");
  const dates = [4, 5, 6, 7, 8, 11, 12, 13, 14, 15].map((d) => `${String(d).padStart(2, "0")}/01`);
  const points = [{ day: 0, date: "Đầu sprint", plan: total, actual: total, done: [] }];
  dates.forEach((date, i) => {
    const day = i + 1;
    const done = sprint.filter((l) => l.day === day);
    points.push({ day, date, plan: total * (1 - day / 10), actual: points[i].actual - sum(done, "swp"), done });
  });
  return { total, points };
}

export function burndownSvg(backlog) {
  const { total, points } = burndown(backlog);
  const x = (d) => 60 + d * 62;
  const y = (v) => 300 - (v / total) * 250;
  const line = (f) => points.map((p) => `${x(p.day)},${y(p[f]).toFixed(1)}`).join(" ");
  const grid = [0, 0.25, 0.5, 0.75, 1].map((r) =>
    `<line x1="60" x2="680" y1="${y(total * r)}" y2="${y(total * r)}" stroke="#e1e4e8"/><text x="50" y="${y(total * r) + 4}" text-anchor="end">${Math.round(total * r)}</text>`).join("");
  const labels = points.map((p) => `<text x="${x(p.day)}" y="322" text-anchor="middle">${p.day ? p.date : "Đầu"}</text>`).join("");
  const dots = points.map((p) => `<circle cx="${x(p.day)}" cy="${y(p.actual).toFixed(1)}" r="4" fill="#0b57d0"/>`).join("");
  const last = points.at(-1);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 360" font-family="sans-serif" font-size="12" fill="#3c4043" role="img" aria-label="Burndown Sprint 1"><rect width="760" height="360" fill="#fff"/><text x="60" y="24" font-size="15" font-weight="bold">Burndown Sprint 1 (SWP còn lại, dữ liệu mô phỏng)</text>${grid}${labels}<polyline points="${line("plan")}" fill="none" stroke="#80868b" stroke-width="2" stroke-dasharray="6 5"/><polyline points="${line("actual")}" fill="none" stroke="#0b57d0" stroke-width="3"/>${dots}<text x="690" y="${y(last.actual) + 4}" fill="#0b57d0" font-weight="bold">còn ${last.actual}</text><line x1="430" x2="460" y1="348" y2="348" stroke="#80868b" stroke-width="2" stroke-dasharray="6 5"/><text x="466" y="352">Kế hoạch</text><line x1="550" x2="580" y1="348" y2="348" stroke="#0b57d0" stroke-width="3"/><text x="586" y="352">Thực tế</text></svg>`;
}

export function markdownTables(backlog) {
  const { epics, leaves } = backlog;
  const ref = (x) => `#${x.number}`;
  const sprint1 = leaves.filter((l) => l.sprint === 1);
  const byStatus = (s) => sprint1.filter((l) => l.status === s);
  const law = leaves.filter((l) => l.constraint);
  const totals = { swp: sum(leaves, "swp"), hours: sum(leaves, "hours"), md: epics.reduce((a, e) => a + e.lab1.md, 0) };
  const statusNote = { Done: "Đạt đủ tiêu chí hoàn thành", "In Review": "", "In Progress": "", Blocked: "" };

  return {
    epicTotals: table(["Epic", "Số issue (sub-issue)", "Tổng SWP", "Tổng giờ", "Ghi chú"], [
      ...epics.map((e) => {
        const l = leavesOf(e, leaves);
        const subs = l.filter((x) => x.parentIssue).length;
        return [`${ref(e)} ${e.title}`, `${e.issues.length} (${subs})`, sum(l, "swp"), n1(sum(l, "hours")), e.constraint ? "Ràng buộc riêng của đề" : ""];
      }),
      ["**Tổng**", `**${backlog.issues.length} (${leaves.filter((x) => x.parentIssue).length})**`, `**${totals.swp}**`, `**${n1(totals.hours)}**`, `${n1(totals.hours / 8)} MD`],
    ]),
    samples: table(["Issue", "Skill chấm (Scope × Complexity → SWP)", "Bạn chốt (đề xuất)", "Lý do"], sampleLeaves(backlog).map((l) => [
      `${ref(l)} ${l.title}`, `${l.scope} × ${l.complexity} → ${l.skillSwp}`, `${l.finalScope} × ${l.finalComplexity} → ${l.swp}`, l.reviewReason ?? "CHƯA CÓ LÝ DO",
    ])),
    lab1: table(["Phần", "LAB-1 (giờ)", "LAB-5 (giờ)", "Chênh", "Vì sao"], [
      ...epics.map((e) => {
        const h = sum(leavesOf(e, leaves), "hours");
        return [`${ref(e)} ${e.title}<br>LAB-1: ${e.lab1.label}`, n1(e.lab1.md * 8), n1(h), signed(h - e.lab1.md * 8), `{{why:${e.key}}}`];
      }),
      ["**Tổng phần so được**", `**${n1(totals.md * 8)}**`, `**${n1(totals.hours)}**`, `**${signed(totals.hours - totals.md * 8)}**`, ""],
    ]),
    backlogList: epics.map((e) => `**${ref(e)} ${e.title}**\n\n` + table(["Issue", "Loại", "Spec", "SWP", "Giờ", "Sprint"], e.issues.flatMap((i) =>
      i.children
        ? [[`${ref(i)} ${i.title}`, "gồm sub-issue", i.spec, "", "", ""], ...i.children.map((c) => [`↳ ${ref(c)} ${c.title}`, c.type, c.spec, c.swp, n1(c.hours), c.sprint])]
        : [[`${ref(i)} ${i.title}`, i.type, i.spec, i.swp, n1(i.hours), i.sprint]]))).join("\n\n"),
    status: table(["Trạng thái", "Số issue", "Tổng SWP", "Ghi chú"], [
      ...["Done", "In Review", "In Progress", "Blocked"].map((s) => [s, byStatus(s).length, sum(byStatus(s), "swp"), s === "Done" ? statusNote.Done : `{{status:${s}}}`]),
      ["**Tổng Sprint 1**", `**${sprint1.length}**`, `**${sum(sprint1, "swp")}**`, ""],
    ]),
    burndown: table(["Ngày", "Kế hoạch còn lại", "Thực tế còn lại", "Lệch", "Xong trong ngày"], burndown(backlog).points.map((p) => [
      p.date, n1(p.plan), p.actual, signed(p.actual - p.plan), p.done.map(ref).join(", ") || "–"])),
    sprints: table(["Sprint", "Thời gian (mô phỏng)", "Số hạng mục", "SWP", "Giờ"], SPRINTS.map((s) => {
      const l = leaves.filter((x) => x.sprint === s.number);
      return [s.name, `${s.start} → ${s.end}`, l.length, sum(l, "swp"), n1(sum(l, "hours"))];
    })),
    values: {
      swp: totals.swp, hours: n1(totals.hours), md: n1(totals.hours / 8), leaves: leaves.length, issues: backlog.issues.length, epics: epics.length,
      lawSwp: sum(law, "swp"), lawHours: n1(sum(law, "hours")), lawCount: law.length,
      doneSwp: sum(byStatus("Done"), "swp"), sprintSwp: sum(sprint1, "swp"), left: sum(sprint1, "swp") - sum(byStatus("Done"), "swp"),
      restSwp: totals.swp - sum(byStatus("Done"), "swp"),
      needPerSprint: n1(Math.round(((totals.swp - sum(byStatus("Done"), "swp")) / 5) * 10) / 10),
      sprintsAtPace: n1(Math.round(((totals.swp - sum(byStatus("Done"), "swp")) / sum(byStatus("Done"), "swp")) * 10) / 10),
      sprint2Swp: sum(leaves.filter((l) => l.sprint === 2), "swp"),
      sprint2Load: sum(leaves.filter((l) => l.sprint === 2), "swp") + sum(sprint1, "swp") - sum(byStatus("Done"), "swp"),
      sprint2After: sum(leaves.filter((l) => l.sprint === 2 && !["I13.1", "I14", "I15"].includes(l.key)), "swp") + sum(sprint1, "swp") - sum(byStatus("Done"), "swp"),
      donePct: Math.round((sum(byStatus("Done"), "swp") / sum(sprint1, "swp")) * 100),
    },
  };
}
