#!/usr/bin/env node
// Structural checks for a SecureLiving article, against docs/style-guide.md Part 5.
// Vale handles words and punctuation. This script handles counts and lengths that
// a model is bad at eyeballing: title and meta description characters, subtitle and
// intro words, heading lengths and case, question headings, parentheses, links, tips,
// sentence and paragraph length, short lists, and reading level (Part 4).
//
// Usage:
//   node tools/review/check.mjs <article.mdx> [--type review|comparison|best-of|guide]
//                               [--terms packets/<slug>/hemmingway/terms.json] [--keyword "main keyword"] [--json]
//
// The type is inferred from the slug when --type is omitted.
// Exit code: 0 when no FAIL, 1 when at least one FAIL.
import { readFileSync, existsSync } from "node:fs";
import { basename, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const argv = process.argv.slice(2);
const opt = (n) => { const i = argv.indexOf(`--${n}`); return i >= 0 ? argv[i + 1] : undefined; };
const file = argv.find((a, i) => !a.startsWith("--") && !(i > 0 && argv[i - 1].startsWith("--") && argv[i - 1] !== "--json"));
if (!file) { console.error("Usage: node tools/review/check.mjs <article.mdx> [--type ...] [--terms ...] [--json]"); process.exit(2); }

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const raw = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
const slug = basename(file).replace(/\.mdx?$/, "");

// ---------- type ----------
function inferType(s) {
  if (/(^|-)vs(-|$)/.test(s)) return "comparison";
  if (/(^|-)reviews?(-|$)/.test(s)) return "review";
  if (/^best-|(^|-)alternatives?(-|$)/.test(s)) return "best-of";
  return "guide";
}
const type = opt("type") ?? inferType(slug);

// ---------- frontmatter ----------
const fmMatch = raw.match(/^---\n([\s\S]*?)\n---\n?/);
const fm = {};
if (fmMatch) for (const line of fmMatch[1].split("\n")) {
  const m = line.match(/^(\w+):\s*(.*)$/);
  if (m) fm[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
}
const body = fmMatch ? raw.slice(fmMatch[0].length) : raw;

// ---------- body to prose blocks ----------
// Drop imports, JSX blocks, figures, code. Keep headings, paragraphs, list items, table rows.
function stripInline(t) {
  return t
    .replace(/<[^>]+>/g, " ")
    .replace(/\{[^}]*\}/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
const words = (t) => (stripInline(t).match(/[A-Za-z0-9$][A-Za-z0-9$'.,%/-]*/g) || []).length;

const lines = body.split("\n");
const blocks = []; // {kind: h2|h3|p|li|table|jsx, text, line}
let inJsx = 0, inCode = false, para = null;
const lineOffset = fmMatch ? fmMatch[0].split("\n").length - 1 : 0;
const flush = () => { if (para) { blocks.push(para); para = null; } };
lines.forEach((l, i) => {
  const ln = i + 1 + lineOffset;
  const t = l.trim();
  if (t.startsWith("```")) { inCode = !inCode; flush(); return; }
  if (inCode) return;
  if (/^import\s/.test(t) || /^export\s/.test(t)) { flush(); return; }
  if (inJsx > 0 || /^<[A-Za-z/]/.test(t)) {
    flush();
    const opens = (t.match(/<[A-Za-z][^>]*[^/]>|<[A-Za-z]+>/g) || []).length;
    const closes = (t.match(/<\/[A-Za-z]+>/g) || []).length;
    const selfClose = /\/>\s*$/.test(t) && inJsx === 0 && opens === 0;
    if (!selfClose) inJsx = Math.max(0, inJsx + opens - closes);
    const tag = (t.match(/^<([A-Za-z]+)/) || [])[1];
    if (tag) blocks.push({ kind: "jsx", tag, text: t, line: ln });
    return;
  }
  if (!t) { flush(); return; }
  let m;
  if ((m = t.match(/^#{4,6}\s+(.*)$/))) { flush(); blocks.push({ kind: "h4", text: m[1].trim(), line: ln }); return; }
  if ((m = t.match(/^(#{2,3})\s+(.*)$/))) { flush(); blocks.push({ kind: m[1] === "##" ? "h2" : "h3", text: m[2].trim(), line: ln }); return; }
  if (t.startsWith("|")) { flush(); if (!/^\|[\s:|-]+\|$/.test(t)) blocks.push({ kind: "table", text: t, line: ln }); return; }
  if (/^([-*]|\d+\.)\s/.test(t)) { flush(); blocks.push({ kind: "li", text: t.replace(/^([-*]|\d+\.)\s/, ""), line: ln }); return; }
  if (para) para.text += " " + t; else para = { kind: "p", text: t, line: ln };
});
flush();

// ---------- results ----------
const results = [];
const add = (level, check, detail) => results.push({ level, check, detail });
const range = (n, lo, hi) => n >= lo && n <= hi;

// Title (no seoTitle field on this site: one title, 60 chars max)
const schema = existsSync(resolve(root, "src/content.config.ts")) ? readFileSync(resolve(root, "src/content.config.ts"), "utf8") : "";
const hasSeoTitle = /seoTitle/.test(schema);
const titleMax = hasSeoTitle ? 70 : 60;
if (fm.title) {
  const n = fm.title.length;
  add(n <= titleMax ? "PASS" : "FAIL", "title length", `${n} chars (max ${titleMax})`);
  if (/\(\s*20\d\d\s*\)|20\d\d\s*:/.test(fm.title)) add("FAIL", "title year", "year in parentheses or followed by a colon");
} else add("FAIL", "title", "missing");
if (hasSeoTitle && fm.seoTitle) add(fm.seoTitle.length <= 60 ? "PASS" : "FAIL", "seoTitle length", `${fm.seoTitle.length} chars (max 60)`);

// Meta description
if (fm.metaDescription) {
  const d = fm.metaDescription, n = d.length;
  add(n > 155 ? "FAIL" : range(n, 140, 155) ? "PASS" : "WARN", "meta description length", `${n} chars (140 to 155)`);
  const sentences = (d.match(/[.?!](\s|$)/g) || []).length;
  if (sentences < 1 || sentences > 2) add("WARN", "meta description sentences", `${sentences} sentences (1 or 2)`);
  if (!/\d|\b(one|two|three|four|five|six|seven|eight|nine)\b/i.test(d)) add("WARN", "meta description number", "no number (price, days, or systems tested)");
  if (!/\b(but|while)\b/i.test(d) && (type === "review" || type === "comparison")) add("WARN", "meta description caveat", "no 'but' or 'while' caveat");
  if (fm.subtitle && d.includes(fm.subtitle)) add("FAIL", "meta description", "repeats the subtitle word for word");
  if (fm.title && d.includes(fm.title)) add("FAIL", "meta description", "repeats the title word for word");
  if (/\b(in this (article|post|guide|review)|learn more|click here)\b/i.test(d)) add("FAIL", "meta description", "talks about the page");
  // Style guide 5.2 rule 1: every content word of the main keyword, in the keyword's order.
  // The keyword comes from --keyword, or from the slug when it's omitted.
  const norm = (t) => t.toLowerCase().replace(/-/g, "");
  const stop = new Set(["vs", "versus", "review", "reviews", "how", "to", "the", "a", "an", "does", "do", "is", "are", "of", "for", "and", "or", "with", "my", "your"]);
  const keyword = (opt("keyword") ?? slug.replace(/-v\d+$/, "").replace(/-/g, " ")).toLowerCase();
  const kwWords = keyword.split(/\s+/).filter((w) => w && !stop.has(w));
  const metaWords = norm(d).split(/[^a-z0-9$%]+/);
  const positions = kwWords.map((w) => metaWords.findIndex((m) => m === norm(w) || m === norm(w) + "s" || m + "s" === norm(w)));
  const missing = kwWords.filter((w, i) => positions[i] < 0);
  if (missing.length) add("WARN", "meta description keyword", `missing "${missing.join('", "')}" from the keyword "${keyword}"`);
  else if (positions.some((p, i) => i > 0 && p < positions[i - 1])) add("WARN", "meta description keyword", `keyword words out of order ("${keyword}")`);
  else add("PASS", "meta description keyword", `uses "${kwWords.join(" ... ")}" in order`);
} else add("FAIL", "meta description", "missing");

// Subtitle
if (fm.subtitle) {
  const n = words(fm.subtitle);
  const [lo, hi] = type === "guide" ? [10, 18] : [13, 22];
  add(range(n, lo, hi) ? "PASS" : "WARN", "subtitle words", `${n} words (${lo} to ${hi})`);
  if (/[;?]/.test(fm.subtitle)) add("FAIL", "subtitle", "contains a question mark or semicolon");
} else add("FAIL", "subtitle", "missing");

// Intro: prose paragraphs before the first H2
const firstH2 = blocks.findIndex((b) => b.kind === "h2");
const introBlocks = blocks.slice(0, firstH2 < 0 ? blocks.length : firstH2).filter((b) => b.kind !== "jsx");
const introParas = introBlocks.filter((b) => b.kind === "p");
const otherIntro = introBlocks.filter((b) => b.kind !== "p");
if (otherIntro.length) add("FAIL", "intro clutter", `${otherIntro.length} list, table, or heading blocks before the first H2`);
// Style guide 5.4: hook, proof and verdict, the other side (comparisons and reviews), then an
// optional one-line hand-off of 12 words or fewer.
const lastIntro = introParas[introParas.length - 1];
const hasHandoff = introParas.length >= 3 && lastIntro && words(lastIntro.text) <= 12;
const bodyParas = hasHandoff ? introParas.slice(0, -1) : introParas;
const introSpec = {
  comparison: { parts: [[30, 60], [30, 60], [15, 40]], total: [90, 160] },
  review: { parts: [[30, 60], [30, 70], [15, 40]], total: [90, 160] },
  "best-of": { parts: [[30, 60], [40, 80]], total: [80, 150] },
  guide: { parts: [[40, 80], [30, 70]], total: [80, 150] },
}[type];
const partNames = ["hook", "proof and verdict", "the other side"];
if (bodyParas.length !== introSpec.parts.length) add("WARN", "intro paragraphs", `${bodyParas.length} paragraphs before the first H2, not counting a hand-off (expected ${introSpec.parts.length})`);
bodyParas.slice(0, introSpec.parts.length).forEach((p, i) => {
  const n = words(p.text), [lo, hi] = introSpec.parts[i];
  add(range(n, lo, hi) ? "PASS" : "WARN", `intro ${partNames[i]}`, `${n} words (${lo} to ${hi}), line ${p.line}`);
});
const introTotal = introParas.reduce((s, p) => s + words(p.text), 0);
if (introParas.length) add(range(introTotal, ...introSpec.total) ? "PASS" : "WARN", "intro total", `${introTotal} words (${introSpec.total[0]} to ${introSpec.total[1]})${hasHandoff ? ", including the hand-off" : ""}`);
if (introParas[0] && /^[^.?!]*\?/.test(stripInline(introParas[0].text))) add("FAIL", "intro opening", "first sentence is a question");
if (introParas[0] && type !== "guide" && /\d/.test(stripInline(introParas[0].text))) add("WARN", "intro hook", "the hook has a number (numbers go in paragraph 2)");
if (lastIntro && /\?\s*$/.test(stripInline(lastIntro.text))) add("FAIL", "intro ending", "the intro ends on a question");

// Headings
const h2s = blocks.filter((b) => b.kind === "h2"), h3s = blocks.filter((b) => b.kind === "h3");
const smallWords = /^(a|an|the|and|or|but|for|of|to|in|on|at|by|vs|with)$/;
const h2Max = type === "best-of" ? 8 : 6;
const isFaqHeading = (t) => /frequently asked questions/i.test(t);
const conclusionIdx = (() => {
  const faqIdx = h2s.findIndex((h) => isFaqHeading(h.text));
  return faqIdx > 0 ? faqIdx - 1 : h2s.length - 1;
})();
for (const h of [...h2s, ...h3s]) {
  const text = stripInline(h.text), n = words(text);
  const [lo, hi] = h.kind === "h2" ? [3, h2Max] : [1, 4];
  if (!isFaqHeading(text) && !range(n, lo, hi)) add("WARN", `${h.kind} length`, `"${text}" is ${n} words (${lo} to ${hi}), line ${h.line}`);
  const lower = text.split(/\s+/).filter((w) => /^[a-z]/.test(w) && !smallWords.test(w));
  const lowerSmall = text.split(/\s+/).filter((w) => smallWords.test(w) && w !== "vs");
  if (lower.length || lowerSmall.length) add("WARN", "heading case", `"${text}" has lowercase words (${[...lower, ...lowerSmall].join(", ")}), line ${h.line}`);
  if (/^[^:]{1,40}:\s/.test(text) && !/^Step \d+:/i.test(text)) add("FAIL", "heading colon", `"${text}" is a Name: Description heading, line ${h.line}`);
  if (/[←-⇿\u{1F300}-\u{1FAFF}]/u.test(text)) add("FAIL", "heading decoration", `"${text}" has an emoji or arrow`);
}
const countable = h2s.filter((h, i) => i !== conclusionIdx && !isFaqHeading(h.text));
const qCount = countable.filter((h) => /\?\s*$/.test(h.text)).length;
const qMax = type === "guide" ? 0.25 : 0.2;
if (countable.length && qCount / countable.length > qMax) add("WARN", "question H2s", `${qCount} of ${countable.length} H2s are questions (max ${Math.round(qMax * 100)}%)`);
const h3q = h3s.filter((h) => /\?\s*$/.test(h.text)).length;
if (h3q && !h2s.some((h) => isFaqHeading(h.text))) add("WARN", "question H3s", `${h3q} H3s are questions`);
const h2Target = { comparison: [6, 9], "best-of": [8, 9], review: [10, 12], guide: [6, 8] }[type];
add(range(h2s.length, ...h2Target) ? "PASS" : "WARN", "H2 count", `${h2s.length} H2s (${h2Target[0]} to ${h2Target[1]} without a brief)`);
for (const h of blocks.filter((b) => b.kind === "h4")) add("FAIL", "H4 heading", `"${stripInline(h.text)}" (H2 and H3 only), line ${h.line}`);
blocks.forEach((b, i) => {
  if (b.kind === "h2" && blocks[i + 1]?.kind === "h3" && !isFaqHeading(b.text)) add("WARN", "H2 with no lead-in", `"${stripInline(b.text)}" goes straight into an H3, line ${b.line}`);
});
if (h2s[0] && /^what (is|are)\b/i.test(stripInline(h2s[0].text))) add("WARN", "definition opener", `first H2 "${stripInline(h2s[0].text)}" is a definition`);

// FAQ and conclusion
const hasFaq = blocks.some((b) => b.kind === "jsx" && b.tag === "FAQ") || h2s.some((h) => isFaqHeading(h.text));
add(hasFaq ? "PASS" : "FAIL", "FAQ", hasFaq ? "present" : "missing");
const conclusion = h2s[conclusionIdx];
if (conclusion) {
  const start = blocks.indexOf(conclusion);
  const end = blocks.findIndex((b, i) => i > start && b.kind === "h2");
  const cWords = blocks.slice(start + 1, end < 0 ? blocks.length : end).filter((b) => b.kind === "p" || b.kind === "li").reduce((s, b) => s + words(b.text), 0);
  const cRange = { comparison: [120, 180], review: [120, 200], "best-of": [90, 140], guide: [60, 120] }[type];
  add(range(cWords, ...cRange) ? "PASS" : "WARN", "conclusion length", `"${stripInline(conclusion.text)}": ${cWords} words (${cRange[0]} to ${cRange[1]})`);
}

// Whole article
const prose = blocks.filter((b) => ["p", "li", "table"].includes(b.kind));
const proseText = prose.map((b) => b.text).join(" ");
const totalWords = prose.reduce((s, b) => s + words(b.text), 0)
  + blocks.filter((b) => b.kind === "jsx").reduce((s, b) => s + 0, 0);
const parens = (stripInline(proseText).match(/\([^)]*\)/g) || []).length;
const perParens = parens ? Math.round(totalWords / parens) : Infinity;
add(parens === 0 || perParens >= 300 ? "PASS" : "WARN", "parentheses", `${parens} in ${totalWords} words (about 1 per 300 max)`);

// Sentences, paragraphs, lists, reading level (style guide Part 4, "Sentences and paragraphs" and "Lists and tables")
const sentencesOf = (t) => stripInline(t).split(/(?<=[.?!]["')]?)\s+(?=["'(]?[A-Z0-9$])/).filter((s) => words(s) > 0);
const longSentences = [];
for (const b of blocks.filter((x) => x.kind === "p" || x.kind === "li")) {
  for (const s of sentencesOf(b.text)) { const n = words(s); if (n > 30) longSentences.push({ n, line: b.line, s }); }
}
add(longSentences.length ? "WARN" : "PASS", "long sentences", longSentences.length
  ? `${longSentences.length} over 30 words: ${longSentences.slice(0, 5).map((x) => `line ${x.line} (${x.n})`).join(", ")}${longSentences.length > 5 ? ", ..." : ""}`
  : "none over 30 words");
const longParas = blocks.filter((b) => b.kind === "p").map((b) => ({ line: b.line, n: sentencesOf(b.text).length })).filter((p) => p.n > 4);
add(longParas.length ? "WARN" : "PASS", "long paragraphs", longParas.length
  ? `${longParas.length} over 4 sentences: ${longParas.slice(0, 5).map((p) => `line ${p.line} (${p.n})`).join(", ")}${longParas.length > 5 ? ", ..." : ""}`
  : "none over 4 sentences");
const shortLists = [];
for (let i = 0; i < blocks.length; i++) {
  if (blocks[i].kind !== "li" || blocks[i - 1]?.kind === "li") continue;
  let j = i; while (blocks[j + 1]?.kind === "li") j++;
  if (j - i + 1 <= 2) shortLists.push(`line ${blocks[i].line} (${j - i + 1})`);
}
if (shortLists.length) add("WARN", "short lists", `${shortLists.length} lists of one or two items: ${shortLists.join(", ")}`);
const syllables = (w) => {
  w = w.toLowerCase().replace(/[^a-z]/g, "");
  if (!w) return 0;
  if (w.length <= 3) return 1;
  w = w.replace(/(?:[^laeiouy]es|[^laeiouy]ed|[^laeiouy]e)$/, "").replace(/^y/, "");
  return Math.max(1, (w.match(/[aeiouy]+/g) || []).length);
};
{
  const sents = blocks.filter((b) => b.kind === "p" || b.kind === "li").flatMap((b) => sentencesOf(b.text));
  const ws = sents.flatMap((s) => s.match(/[A-Za-z][A-Za-z'-]*/g) || []);
  if (sents.length && ws.length) {
    const grade = 0.39 * (ws.length / sents.length) + 11.8 * (ws.reduce((s, w) => s + syllables(w), 0) / ws.length) - 15.59;
    add(grade <= 9 ? "PASS" : "WARN", "reading level", `grade ${grade.toFixed(1)} (Flesch-Kincaid, aim 8 or lower, warn above 9)`);
  }
}

const tips = blocks.filter((b) => b.kind === "jsx" && b.tag === "Admonition").length;
add(range(tips, 2, 4) ? "PASS" : "WARN", "tips", `${tips} Admonition callouts (2 to 4)`);

const linkRe = /\]\((\/(?:home-security-systems|guides)\/[a-z0-9-]+\/?)[^)]*\)|href=["'](\/(?:home-security-systems|guides)\/[a-z0-9-]+\/?)["']/g;
const links = [...body.matchAll(linkRe)].map((m) => (m[1] || m[2]).replace(/\/?$/, "/"));
const dupes = [...new Set(links.filter((l, i) => links.indexOf(l) !== i))];
add(range(new Set(links).size, 5, 10) ? "PASS" : "WARN", "internal links", `${links.length} links to ${new Set(links).size} destinations (aim 5 to 10)`);
if (dupes.length) add("WARN", "duplicate internal links", dupes.join(", "));
const selfLink = links.find((l) => l.endsWith(`/${slug}/`));
if (selfLink) add("FAIL", "self link", selfLink);

const hasAffiliate = /CompanyData\.website|<PromoLine/.test(body);
if (type !== "guide") add(hasAffiliate ? "PASS" : "FAIL", "affiliate links", hasAffiliate ? "present" : "none found");
if (/ArticlePromoBox/.test(body)) add("FAIL", "ArticlePromoBox", "never use it, the layout adds one");
if (/on this page|table of contents/i.test(proseText)) add("FAIL", "table of contents", "found");

// Word count against brief
const termsPath = opt("terms");
if (termsPath && existsSync(termsPath)) {
  const terms = JSON.parse(readFileSync(termsPath, "utf8"));
  if (terms.wordCount) {
    const lo = Math.round(terms.wordCount * 0.9), hi = Math.round(terms.wordCount * 1.1);
    add(range(totalWords, lo, hi) ? "PASS" : "WARN", "word count", `${totalWords} words (brief ${terms.wordCount}, ${lo} to ${hi})`);
  }
  if (terms.sections) add(Math.abs(h2s.length + h3s.length - terms.sections) <= 2 ? "PASS" : "WARN", "section count", `${h2s.length + h3s.length} H2s and H3s (brief ${terms.sections})`);
} else add("INFO", "word count", `${totalWords} words`);

// ---------- output ----------
const fails = results.filter((r) => r.level === "FAIL").length;
const warns = results.filter((r) => r.level === "WARN").length;
if (argv.includes("--json")) {
  console.log(JSON.stringify({ file, type, fails, warns, results }, null, 2));
} else {
  console.log(`${file}  (type: ${type})`);
  for (const lvl of ["FAIL", "WARN", "PASS", "INFO"]) for (const r of results.filter((x) => x.level === lvl)) console.log(`  ${lvl.padEnd(4)}  ${r.check}: ${r.detail}`);
  console.log(`\n${fails} FAIL, ${warns} WARN`);
}
process.exit(fails ? 1 : 0);
