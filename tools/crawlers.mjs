/* Writes the plain-text side of the roadmap for search engines, AI assistants and
   readers without JavaScript. The page itself is drawn by JavaScript, so without
   this they'd see an almost empty page. Run by build.py; needs Node.

   Output: llms.txt, llms-full.txt (https://llmstxt.org), src/outline.html (goes into
   <noscript>) and src/schema.html (structured data for <head>).
   Quiz questions and answers are left out on purpose. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const URL_ = "https://www.prashantsinha.dev/roadmaps/salesforce";
const read = (f) => fs.readFileSync(path.join(ROOT, "src", f), "utf8");
const parts = process.argv.slice(2);
const names = "WEEKS,PHASES,CH,PARTS,PROJECTS,PLEVELS,PMODS,EXPLORE,IQX,SITE,M0,M0_LIFE,M0_NAMES,EXAMS";
const D = new Function(parts.map(read).join("\n") + `\nreturn {${names}};`)();

const ents = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", nbsp: " ", rarr: "→", larr: "←", middot: "·", times: "×", hellip: "…", ndash: "–", mdash: "—" };
/** The content's small HTML subset as Markdown. */
const md = (h) =>
  String(h ?? "")
    .replace(/<pre[^>]*>([\s\S]*?)<\/pre>/g, "\n```\n$1\n```\n")
    .replace(/<\/?code[^>]*>/g, "`")
    .replace(/<\/?(b|strong)>/g, "**")
    .replace(/<a [^>]*href="(#[^"]*)"[^>]*>([\s\S]*?)<\/a>/g, `[$2](${URL_}$1)`)
    .replace(/<a [^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, "[$2]($1)")
    .replace(/<li[^>]*>/g, "\n- ")
    .replace(/<(br|\/p|\/ul|\/ol|\/div|\/tr)[^>]*>/g, "\n")
    .replace(/<[a-z/!][^>]*>/gi, "")
    .replace(/&(#39|[a-z]+);/g, (m, e) => ents[e] ?? m)
    .trim();
const line = (h) => md(h).replace(/\s+/g, " ");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const list = (v) => (Array.isArray(v) ? v : v ? [v] : []);

const chapters = [...D.CH].sort((a, b) => a.n - b.n);
const core = D.WEEKS.filter((w) => !w.optional), extra = D.WEEKS.filter((w) => w.optional);
const counts = `${core.length} core weeks, ${extra.length} optional MuleSoft weeks, ${chapters.length} chapters and ${D.PROJECTS.length} portfolio projects`;
const summary = `A free, self-paced study plan from Salesforce basics to three certifications: Platform Administrator, Platform Developer and Agentforce Specialist. ${counts}.`;

/* ---------- llms.txt ---------- */
const idx = [
  "# Salesforce Mastery Roadmap", "", `> ${summary}`, "",
  `Made by ${D.SITE.author}. No account is needed and progress is saved in the reader's own browser. There are no deadlines. ` +
    "It is an independent study guide, not affiliated with or endorsed by Salesforce, Inc. " +
    "The roadmap is one web page: links with a # open a section of it and need JavaScript, so read the full text file below instead if you can't run scripts.",
  "", "## Read this first", "",
  `- [Full text](${URL_}/llms-full.txt): Every week, chapter, project and interview question as Markdown.`,
  `- [The roadmap](${URL_}): The interactive version for learners.`,
  "", "## Chapters", "",
  ...chapters.map((c) => `- [Chapter ${c.n}: ${line(c.title)}](${URL_}#ch-${c.n}): ${line(c.blurb)}`),
  "", "## Sections", "",
  `- [Weekly roadmap](${URL_}#roadmap): Goal, checklist and interview question for each week.`,
  `- [Video guide](${URL_}#videos): Free masterclasses split into timestamped chapters.`,
  `- [Interview prep](${URL_}#interview): Questions with answers, by module.`,
  `- [Projects](${URL_}#projects): ${D.PROJECTS.length} projects from beginner to expert.`,
  `- [Certifications](${URL_}#certs): Exam weights and what to take next.`,
  "", "## Optional", "",
  `- [Beyond the exams](${URL_}#explore): ${D.EXPLORE.map((e) => line(e.name)).join(", ")}.`,
  ...(D.SITE.repo ? [`- [Source code](${D.SITE.repo}): MIT licence.`] : []),
  "- [prashantsinha.dev](https://www.prashantsinha.dev/llms.txt): The author's notes and other work.", "",
];

/* ---------- llms-full.txt ---------- */
const f = ["# Salesforce Mastery Roadmap: full text", "", `> ${summary}`, "", `Interactive version: ${URL_}`, "", "## Weekly plan", ""];
for (const w of D.WEEKS) {
  f.push(`### Week ${w.n}: ${line(w.title)}${w.optional ? " (optional)" : ""}`, "", `Goal: ${line(w.goal)}`, "");
  if (w.plain) f.push(`In plain words: ${line(w.plain)}`, "");
  for (const i of w.items) {
    const u = !i.url ? "" : i.url[0] === "#" ? URL_ + i.url : i.url;
    f.push(`- ${u ? `[${line(i.label)}](${u})` : line(i.label)}${i.sub ? `: ${line(i.sub)}` : ""}`);
  }
  if (w.iq) f.push("", `Interview question: ${line(w.iq)}`);
  f.push("");
}
f.push("## Chapters", "");
const code = (src, lang) => src && f.push("", "```" + (lang || ""), String(src).trim(), "```", "");
const paras = (p) => list(p).forEach((x) => f.push(md(x), ""));
for (const c of chapters) {
  f.push(`### Chapter ${c.n}: ${line(c.title)}`, "", `Link: ${URL_}#ch-${c.n}`, "", line(c.blurb), "");
  if (c.lede) paras(c.lede);
  if (c.n === 0) {
    f.push("#### The products", "");
    for (const k in D.M0) { const p = D.M0[k]; f.push(`- **${p[1]}**: ${line(p[3])} Main records: ${line(p[4])} Build with: ${line(p[5])}. Don't confuse it with: ${line(p[6])}`); }
    f.push("");
    for (const k in D.M0_LIFE) {
      const l = D.M0_LIFE[k];
      f.push(`#### ${l.n} lifecycle`, "", line(l.lead), "");
      l.s.forEach((s, i) => f.push(`${i + 1}. **${line(s[0])}** (${line(s[1])}): ${line(s[3])} ${line(s[5])}`));
      f.push("");
    }
    f.push("#### Old and new product names", "");
    D.M0_NAMES.forEach((n) => f.push(`- ${line(n[0])} → ${line(n[1])}${n[2] ? `: ${line(n[2])}` : ""}`));
    f.push("");
  }
  if (c.an) { f.push(`#### Analogy: ${line(c.an.h)}`, ""); paras(c.an.p); list(c.an.map).forEach((r) => f.push(`- ${r.map(line).join(" | ")}`)); f.push(""); }
  for (const x of list(c.fl)) { f.push(`#### ${line(x.h)}`, ""); paras(x.p); if (x.cap) f.push(line(x.cap), ""); }
  if (c.gap) {
    f.push(`#### Common mistake: ${line(c.gap.h)}`, ""); paras(c.gap.p);
    if (c.gap.bad) { f.push("Avoid:"); code(c.gap.bad, c.gap.lang); }
    if (c.gap.good) { f.push("Better:"); code(c.gap.good, c.gap.glang || c.gap.lang); }
    paras(c.gap.after);
  }
  if (c.ex) { f.push(`#### Worked example: ${line(c.ex.h)}`, ""); paras(c.ex.p); list(c.ex.steps).forEach((s, i) => { f.push(`${i + 1}. **${line(s[0])}** ${md(s[1])}`); code(s[2], s[3]); }); f.push(""); }
  if (c.radar) { f.push("#### Also worth knowing", ""); c.radar.forEach((r) => f.push(`- **${line(r[0])}**: ${line(r[1])}`)); f.push(""); }
  const iq = [...list(c.iq), ...list(D.IQX[c.n])];
  if (iq.length) { f.push("#### Interview questions", ""); iq.forEach((q) => f.push(`**${line(q[0])}**`, "", md(q[1]), "")); }
}
f.push("## Portfolio projects", "");
for (const p of D.PROJECTS) f.push(`### ${line(p.title)}`, "", `${D.PLEVELS[p.lvl]} · ${D.PMODS[p.mod]} · about ${p.hours} hours · after ${line(p.after)}`, "", line(p.brief), "", ...list(p.deliver).map((d) => `- ${line(d)}`), "");
f.push("## Beyond the exams", "");
for (const e of D.EXPLORE) f.push(`- **${line(e.name)}** (${e.hours}): ${line(e.what)} ${line(e.why)}`);
f.push("");

/* ---------- <noscript> outline ---------- */
const li = (a) => a.map((x) => `<li>${esc(x)}</li>`).join("");
const outline =
  `<noscript><div class="card stack nojs"><h2>The roadmap in plain text</h2><p>${esc(summary)}</p>` +
  `<p>The interactive version needs JavaScript. You can read everything here: <a href="${URL_}/llms-full.txt">the full roadmap as text</a>.</p>` +
  `<h3>Weeks</h3><ul>${D.WEEKS.map((w) => `<li><b>Week ${w.n}: ${esc(line(w.title))}${w.optional ? " (optional)" : ""}.</b> ${esc(line(w.goal))}</li>`).join("")}</ul>` +
  `<h3>Chapters</h3><ul>${chapters.map((c) => `<li><b>Chapter ${c.n}: ${esc(line(c.title))}.</b> ${esc(line(c.blurb))}</li>`).join("")}</ul>` +
  `<h3>Portfolio projects</h3><ul>${li(D.PROJECTS.map((p) => `${line(p.title)}: ${line(p.tag)}`))}</ul></div></noscript>\n`;

/* ---------- structured data ---------- */
const person = { "@type": "Person", name: D.SITE.author, url: "https://www.prashantsinha.dev", sameAs: [D.SITE.linkedin, "https://github.com/prashantsinha3698"] };
const schema = {
  "@context": "https://schema.org", "@type": "Course", name: "Salesforce Mastery Roadmap", description: summary, url: URL_, image: `${URL_}/share.png`,
  inLanguage: "en", isAccessibleForFree: true, educationalLevel: "Beginner to intermediate", author: person, provider: person,
  about: ["Salesforce administration", "Apex", "Lightning Web Components", "Salesforce integration", "Data 360", "Agentforce", "MuleSoft"],
  offers: { "@type": "Offer", price: 0, priceCurrency: "USD", category: "Free" },
  syllabusSections: chapters.map((c) => ({ "@type": "Syllabus", name: `Chapter ${c.n}: ${line(c.title)}`, description: line(c.blurb) })),
};

const put = (file, s) => fs.writeFileSync(path.join(ROOT, file), s);
put("llms.txt", idx.join("\n"));
put("llms-full.txt", f.join("\n").replace(/\n{3,}/g, "\n\n"));
put("src/outline.html", outline);
put("src/schema.html", `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>\n`);
