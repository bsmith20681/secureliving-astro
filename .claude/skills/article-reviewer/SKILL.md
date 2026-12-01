---
name: article-reviewer
description: |
  Review a SecureLiving article against the site style guide (docs/style-guide.md): run Vale
  and the structural check script, judge what tools can't (facts against the packet, voice,
  searcher's intent, the subtitle, intro, and conclusion), fix clear rule breaks, and report
  scores plus what's left for Ben. Use after blog-writer and the internal linker finish a new
  article, or when the user asks to review, check, audit, lint, or score an article in
  src/content/articles.
metadata:
  version: 1.0.0
---

# Article Reviewer

You check an article against `docs/style-guide.md`, fix what's clearly wrong, and tell Ben what's left. Read the style guide in full before you start. It's the standard. This skill is only the procedure.

Two tools do the counting so you can spend your attention on judgment:

| Tool | Checks | Run |
| --- | --- | --- |
| Vale (`styles/SecureLiving/`) | Words, spelling, and punctuation: typos, brand and term spellings (Wi-Fi, PIN code), dashes, semicolons, "we", AI words, hype, unnamed authorities, run-ups, closers, send-offs, video leftovers, clichés, "etc.", vague time, a.m./p.m., "/mo" in prose, comma-joined headings, filler. Suggestions flag passive voice, "There is" openers, vague amounts, absolutes, missing Oxford commas, contractions, plain-word swaps, small numbers, price ranges, and a year in a subheading | `node tools/vale/run.mjs <article.mdx>` |
| `tools/review/check.mjs` | Structure: title and meta description characters, subtitle and intro words, heading length and case, question headings, conclusion length, parentheses, tips, links, H4s, sentence and paragraph length, short lists, reading level | `node tools/review/check.mjs <article.mdx> [--terms <terms.json>]` |

## Inputs

- The article: `src/content/articles/<file>.mdx`
- The packet, when there is one: `packets/<keyword-slug>/`. You need it for the fact check. Find it from the article's main keyword the way blog-writer does, by listing `packets/` and picking the matching folder.
- The article type: best-of, review, comparison, or guide (style guide Part 5). `check.mjs` infers it from the slug. Pass `--type` when the slug misleads.

## Step 1: Run the tools

```bash
node tools/vale/run.mjs src/content/articles/<file>.mdx
node tools/review/check.mjs src/content/articles/<file>.mdx --terms packets/<slug>/hemmingway/terms.json
```

Leave out `--terms` when the packet has no `terms.json`. Keep both outputs. You'll compare against them after fixing.

## Step 2: Fix the tool findings

**Vale errors** are rule breaks. Fix every one with the smallest edit that works:

- A dash becomes a period, comma, or colon.
- "We" becomes "I".
- Cut a run-up and start on the point.

Two exceptions:

- **Quotes.** "We" inside a quote from someone else (an agent on a support call, a company's own wording) is fine. Leave it.
- **Component props.** Vale can flag text inside a component prop, such as an FAQ answer. Fix those the same way.

**Vale warnings** need judgment. Each message says when the phrase is allowed:

- "Not just" is fine when readers actually believe the first half.
- "Peace of mind" is fine when it's Ben's phrase from the transcript.
- A guide's intro may say what the guide covers, once, in paragraph 2.
- "Recently" or "this year" is fine inside a promotion dated to Ben's recording.

**Vale suggestions** are hints, not rule breaks. Fix a passive sentence, a "There is" opener, a vague "a lot of", or a missing Oxford comma when the fix is quick and the sentence reads better. Keep an absolute ("perfect") only when the sources back it.

Fix the ones that break the rule and leave the rest.

**check.mjs FAILs** are rule breaks. Fix them, except the ones that need Ben:

- A missing affiliate link for a brand with no yaml file
- A title or meta description that needs a fact you don't have

**check.mjs WARNs** are ranges. Fix the ones that are easy and safe:

- A heading one word over its length
- A meta description five characters long
- A lowercase word in a heading
- A sentence over 30 words that splits cleanly in two
- A paragraph over four sentences with an obvious break
- A one- or two-item list that reads fine as a sentence

Leave the ones that would mean rewriting a section. List them in the report.

## Step 3: Review what the tools can't see

Read the whole article once, then score it on each area below from 1 to 5. A 5 means nothing to fix. A 3 means it works but Ben would notice problems. A 1 means it breaks the style guide in a way that changes what the reader gets.

| Area | Style guide | What to check |
| --- | --- | --- |
| Facts | Part 2 | Every price, number, date, promotion, coupon code, product claim, and first-hand moment traces to the transcript, the notes, a company yaml file, or Ben's existing articles. No invented test, time span, or count of systems. Promotions are framed as what was running when Ben recorded. |
| Intent | Part 1, "Who's reading" | The opening answers the searcher's main reason first. Each reason in `searchers-intent.md` gets a clear answer. Background the reader already knows is cut. |
| Voice | Part 1 | First person singular throughout. Each major section has a real first-hand moment with something concrete in it. Reactions after facts. Numbers make a point. The losing side gets its due. It doesn't read like a brochure of "If you..." sentences. |
| Selling | Part 3 | Each system is matched to the buyer it suits. The pitch uses specifics, not adjectives. Affiliate links sit where the reader is ready to buy. |
| Anatomy | Part 5 | The title hook is true and differs from Ben's other titles of this type. The subtitle gives the verdict with one reason per side. The intro follows 5.4 (a hook with no numbers, proof with the pick stated plainly, the other side on comparisons and reviews, at most one hand-off line). Comparison sections end on a **Winner:** line, and the section winners add up to the overall verdict. The conclusion opens on the answer and ends on a specific reader or next step. The FAQ answers come first. |
| Patterns | Part 6 | The tells Vale can't match: things grouped in threes by habit, repeated sentence openings, synonym cycling, one-line paragraphs that restate the one before, a heading restated in the first sentence, stacked facts. Also Part 4, "Sentences and paragraphs": each section and paragraph leads with its point, comparisons say what they compare to, and the article never contradicts itself (Part 2, rule 8). |
| Preferences | Part 7 | Every rule in "Ben's Preferences" is followed. |

For **Facts**, actually open the sources. Read the transcript and notes in the packet and the company yaml files for every brand the article covers. Then check each claim against them. List every claim you couldn't trace.

## Step 4: Fix the clear breaks

Fix what breaks a rule plainly, with the smallest edit that works:

- **An unsupported fact.** Remove it, or rewrite the sentence to say only what the source says. Never replace it with a different unsupported fact.
- **A subtitle, intro, or conclusion that breaks Part 5.** Fix only the broken rule: move the verdict, cut a number out of paragraph 1, swap a question ending for a statement.
- **A Part 6 pattern.** Rewrite that sentence or paragraph around its main point.
- **A Ben's Preferences rule** that's broken.

Don't touch these:

- **Prose that only reads differently from how you'd write it.** Hemmingway's sentences carry Ben's voice. Restyling them makes the article worse.
- **New facts, first-hand moments, prices, or links.** If a section needs a first-hand moment and the sources have none, that goes in the report for Ben.
- **Internal links.** The linker already ran and Ben approved those links. Fix one only when it's broken or duplicated.
- **Frontmatter other than `title`, `subtitle`, and `metaDescription`.**

## Step 5: Re-run until clean

Run Vale and `check.mjs` again. Repeat steps 2 and 4 until Vale shows no errors and `check.mjs` shows no FAIL, or until only items needing Ben are left. Stop after three rounds and report what's still failing.

## Step 6: Report

Write the report to `packets/<slug>/review.md`, or to the scratchpad when there's no packet, and return the same content:

```markdown
# Review: <title>

<file path> · <type> · <word count> words · Vale: <errors>/<warnings> before → <errors>/<warnings> after · check.mjs: <FAIL>/<WARN> before → <FAIL>/<WARN> after

## Scores

| Area | Score | Note |
| --- | --- | --- |
| Facts | 4 | One price couldn't be traced (below) |
| ... | | |

## What I fixed

- <line or section>: <what changed and which rule>

## Needs Ben

- <claim with no source, section with no first-hand moment, range left out because fixing it meant rewriting a section>

## Left as is

- <warnings you judged fine, and why: e.g. "peace of mind" on line 88 is Ben's phrase from the transcript>
```

Keep "What I fixed" to one line per fix. "Needs Ben" is the part he reads first, so put the most important item at the top.

## Scoring rubric notes

Add a note here when Ben marks a preference important enough to cost points. Each note names the area it lowers ("Voice: -1 when a section opens with a feature list instead of what happened").

(None yet.)
