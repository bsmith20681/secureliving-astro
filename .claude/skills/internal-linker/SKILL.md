---
name: internal-linker
description: >
  Find and add internal links between SecureLiving articles in src/content/articles. Uses Gemini
  embeddings to shortlist which paragraphs could link to which articles, then proposes exact
  in-body edits where a link helps the reader and applies them after Ben approves. Use when the
  user asks to add or find internal links, link opportunities, or orphan pages, or to run an
  internal linking pass on one article or the whole site.
---

# Internal Linker

Embeddings make a shortlist. You make the call. The script finds which paragraphs could plausibly
link to which pages. You then decide whether each link helps the reader, pick the anchor, and
write the edit.

The linking rules (anchors, placement, affiliate separation) live in `docs/style-guide.md`,
section 5.10. Read it before step 2 and follow it. A link goes in only when the paragraph makes
the reader want the target page.

## New article mode

Use this mode when Ben asks to link one new article, usually right after blog-writer finishes it. It differs from a site-wide pass in three ways:

1. **Both directions.** Find links out of the new article (run the script with
   `--source <slug>`). Also find links into it from older articles: run the script without
   `--source`, then keep only the candidates whose target is the new article.
2. **Different caps.**
   - **Out:** aim for 5 to 10 links in total, not 3. Follow this priority order:
     1. Ben's review of each brand the article names
     2. Comparisons that involve a brand named here
     3. Best-of and alternatives articles for the category
     4. Guides that answer a question a paragraph raises
   - **In:** up to 5 older articles, at most one link each.
   - **First link:** put one in the intro when a review of the brand or the broader list fits there.
3. **The silo rule applies.** A `pageType: supporting` article must link to the
   `pageType: topLevel` article its topic belongs to. Pick it by shared brand and topic. If
   it's unclear which top-level page that is, say so in the proposal and let Ben pick.

The new article has no links yet, so Hemmingway's plain-text mentions of Ben's other articles
("as I found in my Cove review") are the first places to look.

## Steps

### 1. Run the script

From the project root, writing to the scratchpad directory:

```bash
node .claude/skills/internal-linker/linker.mjs --out <scratchpad>/links.json
```

- One article only: add `--source <slug>`. Use this when the user names an article, or right
  after blog-writer finishes a new one.
- No API key, or the user only wants the audit: add `--no-embed`. You still get the link graph,
  orphans and broken links, but no candidates or paragraph picks.
- The key comes from `GEMINI_API_KEY` in the environment or `.env`. Never ask the user to paste
  it into the chat. If it's missing, run with `--no-embed` and tell them to add it to `.env`.

The script prints a summary and writes the full result to the `--out` file. Read that file.

### 2. Pick the links

Work in this order:

1. **`brokenLinks`**: fix these first. They point at an article that doesn't exist or at the
   wrong section.
2. **`orphans`**: pages nothing links to. Give each one at least one link from wherever it
   fits best, even if that candidate ranks lower than you'd normally take.
3. **`candidates`**: the shortlist, ranked per source article. When two candidates are about
   equally good, prefer the target with the lower `targetInbound`.

For each candidate, read the paragraph in the file (you have `file` and `line`) and decide:

- **Does the paragraph actually raise the target's question?** A paragraph about Cove's
  cellular backup can link to `does-simplisafe-work-without-wifi` only if the reader would
  plausibly want that next. If you have to explain why it relates, drop it.
- **`score` is only for ranking.** Compare scores within one source article. Never treat a
  number as a pass mark. Every page on this site is about home security, so everything scores
  "similar". `rank` and `aboveMedian` matter more than `score`.
- **High similarity is not duplication here.** `cove-vs-adt` and `cove-vs-ring` score high
  because they share a brand. They should link to each other. Don't suggest merging pages
  because of a score.
- **Skip** paragraphs flagged `hasAffiliate` (style guide 5.10), paragraphs that already have
  2 or more links (`existingLinks`), headings, tables and FAQ blocks. The script already leaves
  most of these out.

### 3. Write the edit

1. **Link a phrase that's already there.** Find two to five words in the sentence that name the
   target's topic, and turn them into the link. This should cover most links.
2. **If there's no such phrase,** you may change a few words in the sentence so it names the
   target ("when I compared Cove and Vivint"). Keep the sentence's meaning, and keep the change
   to about eight words or fewer.
3. **Never add a sentence or clause just to carry a link.** "Which aligns closely with…",
   "For more on this, see…" and similar bolt-ons are out. If the link needs a new sentence,
   drop it.
4. Use root-absolute URLs with the trailing slash, exactly as `targetUrl` gives them:
   `[how to cancel ADT](/home-security-systems/how-to-cancel-adt/)`.

**Caps per article per run:** at most 3 new links, except in New article mode. One link per
destination, so skip a target the article already links to anywhere. Respect the 5 to 10 total: if
`internalLinksOut` is already 10 or more, propose only fixes and orphan links.

Keep anchors varied. Within this run, don't use the same anchor wording for one target from
two different source articles.

### 4. Present and wait

Show one table, then the edits. Don't touch any file until Ben approves.

| # | Source | Target | Why | Kind |
| :- | :--- | :--- | :--- | :--- |
| 1 | `cove-review` | `/home-security-systems/cancel-cove-security/` | Paragraph on Cove's no-contract policy | link / orphan / fix |

For each row:

- **File and line:** `src/content/articles/cove-review.mdx:142`
- **Before:** the exact sentence as it is now
- **After:** the same sentence with the link

Ben may approve all, some ("1, 3, 4"), or none. Also list what you looked at and dropped, one
line each, so he can pull back anything he wants.

### 5. Apply and verify

1. Apply each approved edit with the Edit tool, using the exact before sentence as
   `old_string`. If it no longer matches (the file changed), re-read the paragraph and show
   Ben the new version before you apply it.
2. Rerun the script with `--no-embed` and confirm: the new links show up in
   `internalLinksOut`, `brokenLinks` is empty, and the orphans you linked are gone from
   `orphans`.
3. Report: the links you added (source → anchor → target) and any orphans still left.

## Notes on the script

- **What it reads.** Articles only, with URLs built from `category`: "Home Security Systems"
  becomes `/home-security-systems/`, and "Guides" becomes `/guides/`. If a new category gets
  a route in `src/pages`, add it to `SECTIONS` in `linker.mjs`.
- **What it counts as a link.** `](/section/slug/)` and `href="/section/slug/"` anywhere in
  the body, including component props, plus absolute secureliving.com URLs. Navigation,
  breadcrumbs and the footer aren't counted. Body links are what this skill manages.
- **How it embeds.** It uses `gemini-embedding-001` at 768 dimensions by default
  (`--dims 1536` or `3072` for more precision), and normalizes vectors so the dot product is
  the cosine similarity. Each source paragraph is embedded as `RETRIEVAL_QUERY`. Each target
  page is embedded as `RETRIEVAL_DOCUMENT` from its title, subtitle, meta description and H2s,
  so the question it asks is "which page answers what this paragraph raises?"
- **Cache.** `cache/embeddings.json` is keyed by a hash of model, dimensions, task type and
  text, so only changed paragraphs are re-embedded. It's gitignored, and deleting it is safe.
