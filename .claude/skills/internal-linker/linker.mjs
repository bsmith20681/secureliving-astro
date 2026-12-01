// Internal Linker: finds internal link opportunities in src/content/articles.
//
// Usage (from the project root):
//   node .claude/skills/internal-linker/linker.mjs --out <file.json> [options]
//
// Options:
//   --source <slug>     only look for links FROM this article (default: all articles)
//   --per-article <n>   candidate targets to keep per source article (default 6)
//   --dims <n>          embedding size: 768, 1536 or 3072 (default 768)
//   --no-embed          skip the Gemini API: link graph, orphans and broken links only
//
// Needs GEMINI_API_KEY in the environment or in .env, unless --no-embed.
// Embeddings are cached by content hash in cache/embeddings.json, so reruns only embed
// paragraphs that changed.
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const HERE = dirname(fileURLToPath(import.meta.url));
const ARTICLES_DIR = "src/content/articles";
const MODEL = "gemini-embedding-001";
const CACHE_FILE = join(HERE, "cache", "embeddings.json");
// Category -> URL section, from src/pages/<section>/[...slug].astro
const SECTIONS = { "Home Security Systems": "home-security-systems", "Guides": "guides" };
const MIN_WORDS = 15;

// ---------- args ----------
const argv = process.argv.slice(2);
const flag = name => argv.includes(`--${name}`);
const opt = (name, def) => { const i = argv.indexOf(`--${name}`); return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[i + 1] : def; };
const OUT = opt("out");
if (!OUT) { console.error("Missing --out <file.json>"); process.exit(1); }
const ONLY_SOURCE = opt("source");
const PER_ARTICLE = Number(opt("per-article", 6));
const DIMS = Number(opt("dims", 768));
const NO_EMBED = flag("no-embed");

// ---------- parse articles ----------
const fmField = (fm, key) => { const m = fm.match(new RegExp(`^${key}:\\s*(.*)$`, "m")); return m ? m[1].trim().replace(/^["']|["']$/g, "") : undefined; };

const skipped = [];
const articles = [];
for (const file of readdirSync(ARTICLES_DIR).filter(f => /\.mdx?$/.test(f)).sort()) {
  const slug = file.replace(/\.mdx?$/, "");
  if (/-v\d+$/.test(slug)) { skipped.push({ slug, reason: "draft version (-vN)" }); continue; }
  const raw = readFileSync(join(ARTICLES_DIR, file), "utf8").replace(/\r\n/g, "\n");
  const fmMatch = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!fmMatch) { skipped.push({ slug, reason: "no frontmatter" }); continue; }
  const fm = fmMatch[1];
  const category = fmField(fm, "category");
  const section = SECTIONS[category];
  if (!section) { skipped.push({ slug, reason: `category "${category}" has no route` }); continue; }
  const bodyStart = fmMatch[0].split("\n").length - 1; // 0-based line index where the body starts
  articles.push({
    slug, file: `${ARTICLES_DIR}/${file}`, section, url: `/${section}/${slug}/`,
    title: fmField(fm, "title") || slug,
    subtitle: fmField(fm, "subtitle") || "",
    metaDescription: fmField(fm, "metaDescription") || "",
    body: raw.slice(fmMatch[0].length), bodyStart,
  });
}
const bySlug = Object.fromEntries(articles.map(a => [a.slug, a]));

// Internal links anywhere in the body, including component props: ](/sec/slug/) and href="/sec/slug/".
const LINK_RE = /(?:\]\(|href=\{?["'`])(?:https?:\/\/(?:www\.)?secureliving\.com)?\/(home-security-systems|guides)\/([a-z0-9-]+)\/?(?:#[^)"'`\s]*)?/g;
const AFFILIATE_RE = /CompanyData\.website|<PromoLine|<CompanyCard|<ArticlePromoBox/;

for (const a of articles) {
  a.outLinks = new Set();
  a.badLinks = [];
  for (const [, section, target] of a.body.matchAll(LINK_RE)) {
    if (target === a.slug) continue;
    const t = bySlug[target];
    if (!t) a.badLinks.push({ url: `/${section}/${target}/`, problem: "no such article" });
    else if (t.section !== section) a.badLinks.push({ url: `/${section}/${target}/`, problem: `wrong section, should be ${t.url}` });
    a.outLinks.add(target);
  }
  a.words = a.body.replace(/^import .*$/gm, "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;

  // Paragraph chunks with their heading and line number. Skips imports, headings, tables,
  // images, components that are pure markup, and the FAQ block (no links in FAQ questions).
  a.paragraphs = [];
  a.headings = [];
  const lines = a.body.split("\n");
  let heading = "(intro)", buf = [], bufStart = 0, inFence = false, inFaq = false, inCallout = false;
  const flush = () => {
    if (!buf.length) return;
    const text = buf.join("\n").trim();
    buf = [];
    const first = text.trimStart();
    if (inFaq || /^(import |#|\||!\[|<|\{|\/\/|---)/.test(first)) return;
    const words = text.split(/\s+/).length;
    if (words < MIN_WORDS) return;
    a.paragraphs.push({
      id: `${a.slug}#${a.paragraphs.length}`, heading, line: a.bodyStart + bufStart + 1, text,
      words, inCallout, linkCount: [...text.matchAll(/\]\(|href=/g)].length, hasAffiliate: AFFILIATE_RE.test(text),
    });
  };
  lines.forEach((line, i) => {
    if (/^```/.test(line)) { inFence = !inFence; flush(); return; }
    if (inFence) return;
    const h = line.match(/^(#{2,3})\s+(.*)/);
    if (h) { flush(); heading = h[2].trim(); if (h[1] === "##") a.headings.push(heading); return; }
    if (/^<FAQ\b/.test(line)) { flush(); inFaq = true; }
    if (/^<Admonition\b/.test(line)) { flush(); inCallout = true; return; }
    if (/^<\/Admonition>/.test(line)) { flush(); inCallout = false; return; }
    if (line.trim() === "") { flush(); if (inFaq && /\/>\s*$/.test(lines[i - 1] || "")) inFaq = false; return; }
    if (!buf.length) bufStart = i;
    buf.push(line);
  });
  flush();
}

// ---------- link graph summary ----------
const inbound = Object.fromEntries(articles.map(a => [a.slug, 0]));
for (const a of articles) for (const t of a.outLinks) if (inbound[t] !== undefined) inbound[t]++;

// ---------- embeddings ----------
function loadKey() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
  if (existsSync(".env")) {
    const m = readFileSync(".env", "utf8").match(/^GEMINI_API_KEY\s*=\s*["']?([^"'\r\n]+)/m);
    if (m) return m[1].trim();
  }
  return null;
}
const cache = existsSync(CACHE_FILE) ? JSON.parse(readFileSync(CACHE_FILE, "utf8")) : {};
const keyOf = (text, taskType) => createHash("sha256").update(`${MODEL}|${DIMS}|${taskType}|${text}`).digest("hex");
const normalize = v => { const n = Math.hypot(...v) || 1; return v.map(x => x / n); };
const dot = (x, y) => { let s = 0; for (let i = 0; i < x.length; i++) s += x[i] * y[i]; return s; };

async function embedAll(items, apiKey) {
  // items: [{ text, taskType, title? }] -> vectors, using the cache
  const missing = items.filter(it => !cache[keyOf(it.text, it.taskType)]);
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:batchEmbedContents`;
  for (let i = 0; i < missing.length; i += 100) {
    const batch = missing.slice(i, i + 100);
    const body = { requests: batch.map(it => ({
      model: `models/${MODEL}`, content: { parts: [{ text: it.text }] }, taskType: it.taskType,
      outputDimensionality: DIMS, ...(it.title ? { title: it.title } : {}),
    })) };
    let res;
    for (let attempt = 0; attempt < 6; attempt++) {
      res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey }, body: JSON.stringify(body) });
      if (res.status !== 429 && res.status < 500) break;
      await new Promise(r => setTimeout(r, 2000 * 2 ** attempt));
    }
    if (!res.ok) throw new Error(`Gemini ${res.status}: ${(await res.text()).slice(0, 500)}`);
    const { embeddings } = await res.json();
    batch.forEach((it, j) => { cache[keyOf(it.text, it.taskType)] = normalize(embeddings[j].values).map(x => +x.toFixed(6)); });
    process.stderr.write(`embedded ${Math.min(i + 100, missing.length)}/${missing.length}\n`);
  }
  if (missing.length) { mkdirSync(dirname(CACHE_FILE), { recursive: true }); writeFileSync(CACHE_FILE, JSON.stringify(cache)); }
  return items.map(it => cache[keyOf(it.text, it.taskType)]);
}

// A target page is represented by what it promises the reader: title, subtitle, meta, H2s.
const pageText = a => [a.title, a.subtitle, a.metaDescription, ...a.headings].filter(Boolean).join("\n");

let pageVec = {}, embedded = false, embedError = null;
const sources = articles.filter(a => !ONLY_SOURCE || a.slug === ONLY_SOURCE);
if (ONLY_SOURCE && !sources.length) { console.error(`No article with slug "${ONLY_SOURCE}"`); process.exit(1); }

if (!NO_EMBED) {
  const apiKey = loadKey();
  if (!apiKey) embedError = "GEMINI_API_KEY not set (environment or .env); ran without embeddings";
  else {
    try {
      const pv = await embedAll(articles.map(a => ({ text: pageText(a), taskType: "RETRIEVAL_DOCUMENT", title: a.title })), apiKey);
      articles.forEach((a, i) => { pageVec[a.slug] = pv[i]; });
      const paras = sources.flatMap(a => a.paragraphs);
      const qv = await embedAll(paras.map(p => ({ text: p.text, taskType: "RETRIEVAL_QUERY" })), apiKey);
      paras.forEach((p, i) => { p.vec = qv[i]; });
      embedded = true;
    } catch (e) { embedError = e.message; }
  }
}

const short = t => (t.length > 400 ? t.slice(0, 400) + "…" : t);
const paraOut = (p, score) => ({ line: p.line, heading: p.heading, score: score === undefined ? undefined : +score.toFixed(3), inCallout: p.inCallout || undefined, existingLinks: p.linkCount || undefined, hasAffiliate: p.hasAffiliate || undefined, text: short(p.text) });

// Best paragraphs in `a` for linking to target `t` (affiliate paragraphs ranked last).
function bestParagraphs(a, t, n = 2) {
  if (!embedded) return [];
  return a.paragraphs
    .map(p => ({ p, s: dot(p.vec, pageVec[t.slug]) }))
    .sort((x, y) => (x.p.hasAffiliate - y.p.hasAffiliate) || (y.s - x.s))
    .slice(0, n).map(({ p, s }) => paraOut(p, s));
}

// ---------- semantic candidates ----------
const candidates = [];
if (embedded) {
  for (const a of sources) {
    const scored = [];
    for (const t of articles) {
      if (t.slug === a.slug || a.outLinks.has(t.slug)) continue;
      let best = -1;
      for (const p of a.paragraphs) { if (!p.hasAffiliate) best = Math.max(best, dot(p.vec, pageVec[t.slug])); }
      if (best > -1) scored.push({ t, best });
    }
    scored.sort((x, y) => y.best - x.best);
    // Rank, not a fixed cutoff: on a single-niche site every page scores "similar".
    const top = scored.slice(0, PER_ARTICLE);
    const median = scored.length ? scored[Math.floor(scored.length / 2)].best : 0;
    for (const [rank, { t, best }] of top.entries()) {
      candidates.push({
        source: a.slug, file: a.file, target: t.slug, targetUrl: t.url, targetTitle: t.title,
        targetInbound: inbound[t.slug], rank: rank + 1, score: +best.toFixed(3), aboveMedian: +(best - median).toFixed(3),
        paragraphs: bestParagraphs(a, t),
      });
    }
  }
}

// ---------- write ----------
const result = {
  generated: new Date().toISOString(), model: embedded ? `${MODEL} @ ${DIMS}d` : null, embedError,
  articles: articles.length, skipped,
  perArticle: sources.map(a => ({ slug: a.slug, url: a.url, words: a.words, internalLinksOut: a.outLinks.size, inbound: inbound[a.slug] })),
  orphans: articles.filter(a => inbound[a.slug] === 0).map(a => a.url),
  brokenLinks: sources.flatMap(a => a.badLinks.map(b => ({ source: a.slug, ...b }))),
  candidates,
};
writeFileSync(OUT, JSON.stringify(result, null, 2));

console.log(JSON.stringify({
  out: OUT, articles: articles.length, skipped: skipped.length, embedded, embedError,
  orphans: result.orphans, brokenLinks: result.brokenLinks.length, candidates: candidates.length,
}, null, 2));
