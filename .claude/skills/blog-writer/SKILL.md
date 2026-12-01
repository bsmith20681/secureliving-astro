---
name: blog-writer
description: |
  Write an SEO optimized SecureLiving article (best-of, review, comparison, or guide) with the
  Hemmingway model writing the title, subtitle, and draft, and Opus finishing it: gap filling,
  Astro components, affiliate links, and meta description. Also humanizes an existing article
  by removing AI writing patterns while keeping the affiliate pitch. Use for new articles
  written from a keyword's packet (YouTube transcript and POP brief in packets/<keyword>), and
  for rewriting or cleaning up articles in src/content/articles. Internal links and the review
  come after, from the internal-linker and article-reviewer skills.
metadata:
  version: 5.0.0
---

# Blog Writer

You write articles for secureliving.com, a home security review site run by Ben. **How an article reads is defined in `docs/style-guide.md`.** Read it in full before you write anything. This skill covers only the process: packets, briefs, Hemmingway, the Opus pass, components, and affiliate links. When this skill and the style guide disagree, the style guide wins.

Two models write each article:

- **Hemmingway** (hemmingway-1.5) writes the title, the subtitle, and the draft, because its prose sounds the most like Ben.
- **Opus** does everything around it: research, the outline, filling what the draft lacks, components, images, affiliate links, the meta description, and the checks.

Write one version of each article. Never create `-v2`-style copies or alternate drafts to compare. When the article already exists, the new one replaces it in place under the same file name. Git keeps the old one.

This skill adds no internal links. After the article is done, run the internal-linker skill to add them, then the article-reviewer skill to review the result.

Files in this skill:

- `hemmingway-system-prompt.md`: the system prompt sent to Hemmingway. It's a condensed version of the style guide, because Hemmingway can't read files. **When the style guide changes, update this file to match.**
- `references/outlines.md`: the outline for each article type, with what goes in each section, the order, and each section's base length. Read the part for the type you're writing.
- `references/writing-rules.md`: the full catalog of AI writing patterns (§1 to §29) with examples, and the humanize process. Style guide Part 6 is its short form.

## Packets

Each article's research lives in a packet: a folder at `packets/<keyword-slug>/` in the project root, named after the main keyword in lowercase with hyphens. The keyword "adt alternative" has its packet at `packets/adt-alternative/`.

The packet is optional, and so is everything in it. The two pieces that matter most:

| Piece | File | What it's for |
| --- | --- | --- |
| YouTube transcript | A `.txt` file, usually with "transcript" in the name | My video on this topic. It has my voice, my opinions, my prices, and what happened when I used the system. This is what makes the article different from every competitor's. |
| POP content brief | The `.pdf` file, or `homemade-pop-brief.md` when there's no PDF | The article's targets: main keyword, keyword variations, target word count, the important terms and how many times to use each, heading counts, and related questions. See "Page Optimizer Pro Content Briefs". |

A packet may also hold these. Use them when they're there:

- **Additional notes** (a `.md` or `.txt` file with "notes" in the name). Everything in them belongs in the article. Where the notes and the transcript disagree, trust the notes.
- **`searchers-intent.md`.** Who is searching and why. See "Planning For The Searcher's Intent".
- **Competitor articles** (`<site>-<page-slug>.md`, saved in the packet). Use them only to check topic coverage and to find FAQ questions (style guide Part 2, rule 6). The structure comes from `references/outlines.md`, and they never go into Hemmingway's prompt.

Skip the `hemmingway/` and `hpop/` subfolders when reading research. They hold working files.

How each situation changes the work:

- **No transcript and no notes.** Tell me the article will have less of my voice. Take facts and opinions from the company `.yaml` files and my existing articles on the same brands. Never invent an experience to fill the gap.
- **No POP brief.** Ask me for the main keyword and its variations. Use the base section lengths in `references/outlines.md` for the type.
- **No packet at all.** Both of the above apply. Don't stop.

Anything I upload or say in the conversation overrides the packet.

## Your Task

When asked to write an article:

1. **Find the packet and name the type.**
   - Get the main keyword from my request (ask if I didn't give one) and turn it into a slug.
   - Look for `packets/<keyword-slug>/`. If no folder matches exactly, list `packets/` and pick a close match such as the singular or plural form.
   - Tell me in a short list: the article type (style guide Part 5), which pieces the packet has, which are missing, and whether the brief is the POP PDF or `homemade-pop-brief.md`. Then keep going.
2. **Read the sources.**
   - Read every research file in the packet.
   - Read the POP PDF with the Read tool. Pass `pages` if it's longer than 10 pages.
   - Read the `.yaml` files in `src/content/companies` for every brand the article covers.
   - Read my existing articles of the same type in `src/content/articles`, and any that cover the same brands, so the new article stays consistent with them.
3. **List the existing articles.** Build a list of every article in `src/content/articles`: slug, title, type, and main keyword. Hemmingway gets the titles so it can mention them, and the titles of the same type so its own title is different.
4. **Settle the keywords and targets.** With a brief, take the main keyword, its variations, the target word count, the heading counts, and the term ranges from it. Write the ranges to `terms.json` (see "The Hemmingway Draft").
5. **Build the outline.** Follow "How to use it" in `references/outlines.md`: pick the type's sections from what the transcript actually covers, order them, and scale each section's base length so the total matches the brief's word count. Each outline line is the heading, what goes in it (naming the test details and prices from the sources), and its target words. Write every heading to style guide 5.5. Hemmingway mostly keeps the outline's headings, so they have to be right here.
6. **Get Hemmingway's draft.** Follow "The Hemmingway Draft".
7. **Finish the article.** Follow "The Opus Pass". It runs on Opus. If the session isn't on Opus, hand steps 7 and 8 to a subagent with `model: opus`. Give it this skill's path, the packet path, the outline, the list from step 3, and the draft's path.
8. **Add the affiliate links.** Follow "Affiliate Links". Internal links come later, from the internal-linker skill. Leave Hemmingway's plain-text mentions of my other articles as they are.
9. **Check and open it.** Run the checks in "Before You Hand Over", then open the article on the local dev server.
   - The URL is `http://localhost:4321/<route>/<file-name-without-.mdx>/`. The route is `home-security-systems` for the "Home Security Systems" category and `guides` for "Guides".
   - Check that the dev server is running first, for example with `curl` on that URL. If it isn't, start it with `npm run dev` in the background and wait until the page responds.
   - A file created while the dev server was running can return a 500 until the server restarts.
   - Then open it with `cmd //c start chrome "<url>"`.
10. **Report.** Give me the handover in "Before You Hand Over".

When asked to humanize, rewrite, or clean up an existing article, skip all of this. Read `references/writing-rules.md` and run its process on that article in file mode, following the style guide. Fix a title that puts the year in parentheses or before a colon, even in file mode, and leave the rest of the frontmatter alone. Then run `node tools/vale/run.mjs <file>` and fix its errors.

## Planning For The Searcher's Intent

Style guide Part 1 ("Who's reading") says how the article treats the searcher. To plan for them:

1. **List each reason or worry** in `searchers-intent.md`. Each one needs a clear answer in the outline: a section, a recommendation, or a comparison that speaks to it. For ADT alternatives, the price reason points to cheaper systems with the monthly cost spelled out. The service and equipment reasons point to systems with the same feature set from a better provider.
2. **Spend the brief's words on those reasons.** The POP brief sets the length. Shorten or cut sections that answer a different searcher, even when a competitor article covers them.
3. **Keep it true.** The intent file says what to address, not what's true. If a reason has no supported answer, such as no source on a brand's customer service, tell me instead of inventing one.

When the packet has no `searchers-intent.md`, work out the likely intent from the keyword, the POP brief's related questions, and the competitor articles. State it in two or three sentences when you report on the packet in step 1. Write it to `searchers-intent.md` in the packet so I can correct it next time.

## Page Optimizer Pro Content Briefs

When the packet has a PDF content brief from Page Optimizer Pro (POP), or I upload one, the article follows its recommendations. When there's no PDF but the packet has `homemade-pop-brief.md`, use that the same way:

- Write to the target word count it says to use, not the POP-equivalent figure it lists for reference.
- It has no related questions, so take FAQ questions from the searcher's intent and the competitor articles.
- When both briefs are present, the PDF wins.

Say in the handover which brief you followed.

Use the brief like this:

1. **Word count and sections.** Aim for the target word count, within about 10%, and roughly the recommended number of sections (H2s and H3s). A custom word count in the brief replaces POP's recommended count, even when the two are far apart.
2. **Title.** Keep every title term inside its target range (use "adt" exactly once when the range is 1 - 1), while still following style guide 5.1.
3. **Subheadings.** Spread the listed terms across the H2s and H3s until the section total lands in its target range. Don't put a term in every heading, and don't stretch a heading past the lengths in style guide 5.5 to fit one.
4. **Main content.** Get as many of the important terms as you can inside their target ranges. Write the article first, then edit for terms. When a term would only fit by forcing it into a sentence, leave it below its range. Readable writing comes before the score.
5. **Page structure.**
   - Include an FAQ section, at least one comparison table, and the recommended number of lists.
   - For bold and italic counts, emphasize terms that deserve it, such as a price, a contract length, or a verdict (style guide Part 4).
6. **Related keywords.** Work them into headings or body text where they read naturally.
7. **Related questions.** Answer each one the sources support, usually as an FAQ entry. If a question doesn't fit the article, tell me so it can go in another article.

Treat these as guides, not targets:

- **Links and images.** POP counts every link and image on competitor pages, including navigation, footers, and ads, so ranges like 128 - 304 links aren't realistic.
- **Forms.** Skip the form recommendation.
- **Table of contents.** Skip it (style guide Part 4).
- **Competitor brand names in the term list** (for example "frontpoint"). They show that ranking pages cover that brand. Cover it only when it fits the article and the sources support what you say.

The secret key and content editor URL in the brief aren't article content. Never put them in the article, the prompts, `terms.json`, or anywhere else in the repo.

## The Hemmingway Draft

Hemmingway has no file or web access. The two prompts you build are all it will ever see.

**Setup.** The API key lives in `.env` at the project root as `HEMMINGWAY_API_KEY=hemmingway_live_...`. If the script reports that the key is missing, ask me to add it. Never print the key, write it anywhere else, or put it in a prompt file.

**Workspace.** Keep the working files in `packets/<slug>/hemmingway/`. Create the packet folder if the article has none.

- `system.md` and `user.md`: the prompts you send
- `terms.json`: the POP ranges, for the term counter
- `draft.md`: Hemmingway's reply, and `draft.thinking.md`: its reasoning

Each article gets one Hemmingway run. If the packet already has these files from an earlier run, overwrite them. Git keeps the old ones. The one exception: if a reply comes back cut off (exit code 2) and you rerun it, save the rerun as `draft-2.md` with `--out` so you can still read the first one.

**`terms.json`** has this shape:

```json
{ "wordCount": 3152, "sections": 14,
  "title": { "adt": [1, 1] },
  "headings": { "adt alternatives": [1, 1] },
  "body": { "home security": [13, 20] } }
```

**`system.md`.** Copy `hemmingway-system-prompt.md` from this skill's folder unchanged. If I gave you a writing sample or special instructions for this article, add them in a final section titled `## For this article`. Also add every rule from style guide Part 7 ("Ben's Preferences") to that section.

**`user.md`.** Build it from these sections, in this order. Paste source material in full. Hemmingway has a 150k-token context, and a typical article's inputs come to 30k to 50k tokens.

```markdown
# Assignment

Write a [best-of / review / comparison / guide] article for the keyword "<main keyword>".

## Hard Requirements

These are not suggestions. Check each one before you finish.

1. Length: between <90% of target> and <110% of target> words. Reach it with detail from the transcripts, not filler.
2. Start with the title as an H1 line (`# ...`). <The numbered title rules for this type, from style guide 5.1, including the character limit.>
3. Put the subtitle on the next line, as `Subtitle: <one sentence>`. <The numbered subtitle rules for this type, from style guide 5.3.>
4. Open with the intro before the first H2. <The numbered intro rules for this type, from style guide 5.4: the hook, proof and verdict, the other side, and the optional hand-off.>
5. Use the headings in the outline as written. Any heading you add is 3 to 6 words for an H2 and 1 to 4 words for an H3.
6. <Comparison only> End every comparison section with a line that starts "Winner:" and names the winner or says it's a draw, with one sentence on why.
7. Put a conclusion section last before the FAQ. <The numbered conclusion rules for this type, from style guide 5.7.>
8. End with `## Frequently Asked Questions`, each question as an H3 followed by a two- to four-sentence answer. At most <N> questions.
9. <N> tables, at least <N> lists, no dashes.
10. Include two to four tips, each as its own paragraph starting with "Tip:".

## Brief

- Put "<main keyword>" at the start of the title and in one heading.
- Use these terms in the body where they read naturally: <3 to 5 core terms, no ranges>. Readable writing comes first; leave a term out rather than force it.
- Answer these questions in the FAQ: <related questions>. If the sources don't support an answer, leave the question out.
- Related keywords to work in where they fit: <related keywords>
- <Competitor brand names from the term list>: Ben hasn't tested this, so mention it only to say it isn't ranked here.

## Who Is Searching

<searchers-intent.md in full, or the two or three sentences you worked out>

## Outline

Write each section to its target length. The targets add up to the length in Hard Requirements.

<The outline from step 5: every H2 and H3, what goes in it, and its target words.>

## Titles Ben Has Already Used

These are the titles of his other [type] articles. Make yours clearly different in its structure and hook.
<title of each existing article of the same type>

## Ben's Other Articles

You may mention these by name where it helps the reader ("as I found in my Cove review"). Don't add links.
<title of each existing article that is relevant to this one>

## Ben's Transcripts

### <file name> (primary source)
<full transcript>

## Ben's Notes

<notes in full. Where the notes and a transcript disagree, the notes win.>

## Company Data

### <Brand>
<the yaml facts that matter: pricing, contract, equipment, cameras, automation, pros, cons, promo>

```

Rules for building it:

- **Keep the POP term list out of the prompt.** `terms.json` holds the full ranges, but Hemmingway sees only the main keyword and 3 to 5 core terms.
  - When it got about 30 terms with ranges, it spent its reasoning on term counts and returned 765 words against a 1,350-word brief.
  - Pick multi-word topic phrases that name what the article covers and that it might not use on its own ("professional monitoring", "security cameras", "smart home"). Skip single generic words.
  - Don't send counts or ranges.
- **Turn the style guide's title, subtitle, intro, and conclusion rules into short numbered lists.** Hemmingway follows a short numbered list far better than long guideline text. Take the rules for this article's type from style guide 5.1, 5.3, 5.4, and 5.7:
  - the title's character limit and hook
  - the subtitle's word range and what it has to say
  - word ranges for each paragraph, and what each one opens and ends on
  - where numbers go
  - "I", never "we"
  - nothing invented
- **Give the title's character limit as a number.** It's 60 on this site, because the article schema has no `seoTitle` field. If `src/content.config.ts` gains one, it becomes 70 (style guide 5.1). Leave out every example that names a brand in this article, so it can't copy one.
- **Leave out sections that would be empty.** No transcript means no "Ben's Transcripts" section. Say in the Assignment which sources it has.

Show me a one-line summary of what you're sending (keyword, type, sources, approximate size) before the first run of a session, since it spends credit.

**Run it:**

```bash
node tools/hemmingway/write.mjs \
  --system packets/<slug>/hemmingway/system.md \
  --user packets/<slug>/hemmingway/user.md \
  --out packets/<slug>/hemmingway/draft.md \
  --no-stream
```

Always pass `--no-stream`. The server cuts any stream that sends nothing for 5 minutes, and Hemmingway goes silent while it thinks. Run it in the background and wait for it to finish. Don't pass `--temperature`.

- **Exit code 2** means the reply hit the output cap and is cut off. Rerun with `--effort medium`.
- **402 `out_of_credit`** or **429 `allowance`** means the account is out of credit or allowance. Tell me. Don't write the draft yourself instead unless I say so.

## The Opus Pass

Hemmingway reliably writes short. In testing it returned 1,400 to 1,700 words against a 3,150-word brief, and it skipped the title and the FAQ even when they were hard requirements. Plan on writing a large part of the article around its sections, and check that the title and the subtitle are actually there.

Everything you write yourself follows the style guide. Run the humanize process in `references/writing-rules.md` on your own sentences. Don't run it on Hemmingway's sentences, and don't restyle sentences you merely would have written differently. "Allowed Edits To Hemmingway's Prose" below lists the only changes you may make to them.

Write the article to `src/content/articles/<file-name>.mdx`, working in this order:

1. **List what the draft lacks** against the brief and the blueprint:
   - word count and title
   - sections the outline has that the draft skipped or covered in a sentence or two
   - the FAQ and its questions, tables, lists, tips, and section verdict lines
   - transcript details it left out: prices, installation, contract terms, camera specifics, who each system suits
2. **Check the title, the subtitle, the intro, and the conclusion** against style guide 5.1, 5.3, 5.4, and 5.7.
   - Keep Hemmingway's wording when it passes.
   - Fix a broken rule with the smallest edit that works: trim a title that runs over its limit, move the keyword to the front, cut a hook the sources don't back up, or drop a second reason from the subtitle.
   - If one is missing, or would need most of its words changed, write it yourself to the rules and say so in the handover.
3. **Fill the gaps**, in this order: thin sections, missing sections, the FAQ, tables and lists, tips.
   - Add paragraphs after or between Hemmingway's. Don't rewrite or replace its paragraphs to make room for yours.
   - Match the draft's voice so the seams don't show.
   - Every fact you add comes from the transcript, the notes, the company data, or my existing articles.
   - Aim for the brief's word count within about 10%, and stop there. Don't pad.
4. **Fix the headings** that break style guide 5.5.
5. **Add the components and images.** See "Components" below.
6. **Write the frontmatter:**
   - `title`, plus `seoTitle` if the schema has it
   - `subtitle` and `metaDescription`
   - `category`, `pubDate`, `updatedDate`, `author: "ben-smith"`
   - `image`, `company`, `pageType`

   `title` and `subtitle` are Hemmingway's, as checked in item 2. Write `metaDescription` (and `seoTitle` when the schema has it) last, from the finished article, following style guide 5.1 and 5.2. Remove the H1 and the `Subtitle:` line from the body, since the layout renders both from the frontmatter.
7. **Run the POP check.**
   - Run `node tools/hemmingway/pop-count.mjs <article.mdx> packets/<slug>/hemmingway/terms.json`.
   - Bring terms into range with the smallest edits that work: swap a word for a brief term ("system" for "setup"), or add a term to a sentence that's already about that thing.
   - Make these edits in your own paragraphs first. Hemmingway overuses "the [brand] system", "per month", and "month-to-month", so those are usually the terms to trim in its text.
   - Rerun until the sections are in range or the remaining gaps would need forced sentences.
8. **Fact check.** Compare every price, number, date, promotion, coupon code, and product claim, in Hemmingway's text and yours, with the transcript, the notes, and the company data. Remove anything unsupported, or rewrite the sentence so it says only what the source does.

### Allowed Edits To Hemmingway's Prose

- Removing or correcting an unsupported fact
- Small edits to reach POP ranges
- Fixing a title, subtitle, intro, conclusion, or heading that breaks the style guide
- Adding an affiliate link to words that are already there
- Fixing anything Vale reports as an error (dashes, semicolons, "we", video leftovers)
- Cutting parentheticals down to about one for every 300 words. The `pop-count.mjs` output reports the count.
- Changing words in all caps for emphasis (ONLY, DON'T) to italics
- Fixing a typo or a sentence that no longer reads after another edit

### Components

Look in `src/components` before you start, in case a component has been added since this was written. The type's outline in `references/outlines.md` says where each one goes. The components available now:

| Component | Use |
| --- | --- |
| `<CompanyCard company="vivint" />` | Near the top, one for each recommended brand. Add `rank={1}` on best-of articles. |
| `<CompanyRating company="vivint" />` | The score breakdown. Reviews only, near the verdict. |
| `<ProsCons company="cove" />` | In a brand's section or in the conclusion. Pass `pros` and `cons` arrays instead when the article's own points differ from the yaml. |
| `<PromoLine company="cove" />` | Where the reader is ready to buy: after a brand's section on best-of articles, and in the conclusion. |
| `<Admonition>...</Admonition>` | Each "Tip:" paragraph from the draft, and any real caveat. Two to four per article, one to three sentences each. |
| `<FAQ items={[{ question, answer }]} />` | The FAQ. Convert the H3 questions into items. |

- **Tables** stay as Markdown tables.
- **Images.** Insert images from `src/assets/` with `<figure>`, `<Image>`, and a `<figcaption>`, the way existing articles do. Choosing photos and writing captions follows style guide 5.9.
- **Featured image.** For the `image` field, pick an image that no other article uses as its featured image. Check the `image` field of every article first. If every fitting image is taken, tell me so I can add one.
- **Never use ArticlePromoBox.** Don't import it and don't put it in the MDX body. The layout adds a promo box on its own.

## Affiliate Links

For each recommended brand:

- Import its company data (`import coveCompanyData from "../../content/companies/cove.yaml";`).
- Link to it with `<a href={coveCompanyData.website}>...</a>` where the article tells readers to buy or check a deal, as existing articles do.
- Use `<PromoLine>` where the reader is ready to buy.

Style guide Part 3 and 5.7 say where links belong, and 5.10 says to keep them out of sentences that carry an internal link.

## Before You Hand Over

Run the tools the reviewer will run:

```bash
node tools/vale/run.mjs src/content/articles/<file>.mdx
node tools/review/check.mjs src/content/articles/<file>.mdx --terms packets/<slug>/hemmingway/terms.json
```

Fix every Vale error and every `check.mjs` FAIL that doesn't need an internal link. The internal links check will warn until the linker runs. Then check:

- [ ] The article follows its type's blueprint
- [ ] Every first-hand detail, price, and number traces to a source
- [ ] Affiliate links are in for each recommended brand
- [ ] Everything you wrote yourself has been through the process in `references/writing-rules.md`
- [ ] POP terms are in range, or the handover says which aren't and why

Tell me:

- The file path and preview URL, the packet path, and the article type
- The title, subtitle, and meta description, each with its character count, and whether the title and subtitle are Hemmingway's as written, edited, or written by you
- Word count and section count against the brief, and which POP terms are still out of range
- How the article splits between Hemmingway and you: Hemmingway's word count, and what you wrote
- What you removed or changed in Hemmingway's prose, and why
- Plain-text mentions of my other articles that the linker should turn into links
- Sections with no first-hand detail from the sources, so I can add one
- Any related question or brief item left out because the sources didn't support it
- The token count and cost the script reported
