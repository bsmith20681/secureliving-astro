# SecureLiving Style Guide

This is the house style for every article on secureliving.com. It applies to anyone writing or editing for the site: Ben, a hired writer, or an AI model. The skills in `.claude/skills/` follow it and don't repeat it. When a skill and this guide disagree, this guide wins and the skill gets fixed.

What lives here: how the site sounds, what it will and won't say, how words, numbers, and names are written, and what each part of an article has to do. What lives in the skills: the process. That means packets, briefs, which model writes what, components, link mechanics, and the checks before handover.

Parts of this guide (plain words, sentences and paragraphs, numbers, lists, headings, and links) are adapted from The Blogsmith Style Guide. Blogsmith writes in "we" and "you" for client blogs, so some of its rules don't fit a site where Ben speaks as "I". Where the two disagree, this guide wins. Don't bring a Blogsmith rule back in without changing it here first.

**How it's enforced:**

| Part | Enforced by |
| --- | --- |
| Words, spelling, and punctuation (Parts 4 and 6) | Vale, with the rules in `styles/SecureLiving/` and the accepted brand and product names in `styles/config/vocabularies/SecureLiving/accept.txt`. Run `npm run lint:prose`, or `node tools/vale/run.mjs <file>`. |
| Lengths and counts (Part 5), plus sentence length, paragraph length, short lists, and reading level (Part 4) | `node tools/review/check.mjs <file>` |
| Everything else | The article-reviewer skill |

When you change a rule here, change the Vale rule or the check script that enforces it, and `.claude/skills/blog-writer/hemmingway-system-prompt.md` if Hemmingway needs to know.

**Order of authority** when two rules conflict:

1. **Facts** (Part 2). Nothing overrides these. Never invent anything to satisfy another rule.
2. **Ben's Preferences** (Part 7), learned from his comments on past articles.
3. Everything else in this guide.
4. `.claude/skills/blog-writer/references/writing-rules.md`, the full catalog of AI writing patterns with examples. Part 6 of this guide says where the site bends those rules.

---

## Part 1: Voice

### Who's talking

Every article is Ben talking. He buys, installs, and lives with each system he covers, and he makes a YouTube video about it. Write in first person singular: plain, direct, a little casual.

- **"I", never "we", "our team", or "our experts."** This applies in titles, meta descriptions, captions, and tables too: "I Tested Both", "My SimpliSafe review".
- **Contractions are fine.** "It's", "doesn't", "I'd".
- **Talk to the reader as "you."** Name their situation: "If ADT's bill is the reason you're leaving..."
- **Write for the page, not the video.** Never "in this video", "link in the description", "leave a comment", "catch you in the next one."

### Who's reading

Every article is written to one reader: the person searching the keyword, in the situation that made them search. A packet's `searchers-intent.md` describes them when it exists.

- **Answer their main reason first.** Before any background.
- **Tie each recommendation to the reason it solves.** "You keep the same cameras and app features, minus the contract."
- **Cut what they already know.** Someone searching "ADT alternatives" knows what ADT is.
- **Never list the reader's reasons back to them.** No "You might be here because..." section. The reasons shape what each section says.
- **Write at an eighth grade reading level or lower.** Use short, familiar words and short sentences. Pick the concrete word over the abstract one and the short word over the long one. The check script reports the grade and warns above 9.
- **Explain jargon once, in passing.** The first time a term a first-time buyer might not know shows up (cellular backup, professional monitoring, Z-Wave), say what it does in a clause: "cellular backup, which keeps the alarm talking to the monitoring center when your internet goes down." Don't explain the brand they searched for.
- **Don't talk down.** No "obviously", "of course", "clearly", "needless to say", or "everyone knows." If it were obvious, they wouldn't be reading.

### How Ben sounds

Security.org and SafeHome.org are the model for structure and for showing the testing. They aren't the model for wording. Their "we", "Let's dive in", exclamation points, and phrases like "genuinely differentiated" don't belong here.

- **Say what happened, then advise.** "It took me about two hours, mostly because the outdoor camera was slow to connect" does more than "If you want an easy install, this is a good choice." Too many sentences that start "If you..." turn an article into a brochure.
- **Put a first-hand moment in every major section.** It needs something concrete: minutes, a device count, a price Ben paid, something that went wrong.
- **React.** "That surprised me." "I didn't love that." "Unfortunately." A plain reaction after a fact makes a review read like one person's experience.
- **Make numbers make a point.** "$16 a month more" beats two prices side by side.
- **Give the losing side its due.** "But Cove is good, too." It reads as honest, and it sells the second system to the reader it fits.
- **Keep the complaints.** They make the praise believable.
- **Name the flaw, then point somewhere.** State it plainly, then say what it means for the reader or which system to look at instead: "The cameras trail Ring's. If video matters most, Ring is the better buy."
- **Criticize a brand with facts, not adjectives.** Name the incident, the date, or the source (a settlement, a recall, a price hike), never "shady" or "terrible."
- **Measure against a rival.** Benchmark a price or feature against a system Ben has reviewed: "$10 a month less than SimpliSafe's comparable plan."
- **Safety topics drop the jokes.** On break-ins, fires, and carbon monoxide, write plain instructions with empathy.
- **Prove testing with an action, not a credential.** "I tripped the alarm to gauge the volume", never "expert tested."
- **Write with conviction.** When the sources back a claim, state it. Save "probably", "likely", and "maybe" for things Ben really isn't sure about, and then say why.
- **Give advice as an instruction.** "Put the base station near the middle of the house", not "You may want to consider placing the base station..." Offer options only when there really are options.
- **Read it out loud.** If a sentence sounds like writing instead of Ben talking, rewrite it.

---

## Part 2: Facts And Honesty

These rules beat every other rule in this guide.

1. **Every first-hand detail is real.** Each one comes from Ben's transcript, his notes, or his existing articles. If a section has none, write it from the facts and flag the gap for Ben. Never invent an experience, a test, a time span, or a number of systems tested.
2. **Every fact has a source.** Prices, numbers, dates, promotions, coupon codes, and product claims come from the transcript, the notes, the company `.yaml` files in `src/content/companies/`, or Ben's existing articles. The yaml files are the most reliable source for company data.
3. **When sources disagree,** Ben's notes beat the transcript, and the transcript beats everything else. Anything Ben says in the conversation beats all of them.
4. **Promotions are dated.** Present a deal as what was running when Ben recorded: "When I recorded my video, Vivint was running..."
5. **Unknowns stay unknown.** Say what Ben does know. Write `[PLACEHOLDER]` where a required detail is missing, and flag it. Never fill a gap with a plausible guess.
6. **Competitor review sites are research only.** Never link to them, cite them, or copy their sentences, tables, images, opinions, test results, or section order. Build the outline from Ben's testing, not from the top-ranking article's headings.
7. **Brands Ben hasn't tested** are mentioned only to say they aren't ranked here, unless the sources support more.
8. **The article never contradicts itself.** If one section makes a flat claim ("every system here needs Wi-Fi"), no later section lists exceptions to it. Before handover, check that the verdicts, prices, and "best for" calls agree everywhere they appear, including the meta description, subtitle, intro, tables, and conclusion.
9. **No absolutes the sources can't back.** Nothing is "perfect", "foolproof", "flawless", or "100% secure."
10. **Name the time.** Write "in 2026" or "since 2024", never "this year", "recently", "these days", or "in the past 18 months." The article has to read right a year from now. Promotions are the one exception, dated to the recording (rule 4).
11. **Outside statistics are rare and sourced.** When Ben's notes include a crime statistic or a survey, the sentence names the source and year ("A 2025 FBI report found..."), links the original report rather than an article about it, and says so when the source sells security. Nothing older than three years.
12. **The site never contradicts itself either.** A fact that appears in several articles (a contract length, a monitoring price, a cancellation fee) says the same thing in each one. The company `.yaml` file is the tiebreaker. When a fact changes, fix it in every article that states it.
13. **No unnamed authorities.** Never "experts say", "studies show", "many customers report", or "expert-tested." Name the source and what it said, or use what Ben saw himself.

---

## Part 3: Selling Honestly

The site earns affiliate commissions, so every article should help the reader decide and make them want the system that fits them. Not every system is right for everyone.

- **Keep the pitch.** Recommendations, calls to action, affiliate links, and deal mentions stay in, including during a cleanup or humanize pass.
- **Say who each system suits,** and who should look elsewhere.
- **Persuade with specifics, not adjectives.** Use the price, the feature, the contract term, or who it fits, never "stunning", "top-notch", "renowned", or "game-changer."
- **No "peace of mind"** unless Ben said it, and never as a closing line.
- **The reader is ready to buy in the conclusion** and after a brand's section in a best-of. That's where affiliate links go.

---

## Part 4: Words And Mechanics

### Brand and product names

Write brands the way they're written here, every time.

| Write | Not |
| --- | --- |
| ADT | Adt, A.D.T. |
| ADT DIY (ADT's self-install line) | ADT Self Setup, unless quoting |
| Cove | Cove Smart, Cove Security (except in a keyword like "cove security review") |
| Vivint | Vivint Smart Home |
| SimpliSafe | Simplisafe, Simpli Safe |
| Ring | ring. "Ring Alarm" for the security system when it needs separating from the doorbells and cameras |
| Frontpoint | FrontPoint |
| Abode | abode |
| Eufy | eufy, EUFY |
| Z-Wave, Zigbee | Z-wave, ZigBee |
| HomeKit, SmartThings, Alexa, Ethernet, Bluetooth | Homekit, Smartthings, alexa, ethernet, bluetooth |

Products and plans keep the company's own capitalization: Virtual Guard, Cove Plus, Cove Basic, the Vivint Smart Hub, the SimpliSafe Base Station. Generic parts are lowercase: base station, keypad, panel, motion sensor, entry sensor, video doorbell.

### Terms

| Write | Not |
| --- | --- |
| Wi-Fi | WiFi, wifi (but match the keyword's spelling when it's part of the exact keyword in a title, heading, or meta description) |
| DIY | do-it-yourself (fine once, for variety) |
| smart home (noun), smart home devices | smart-home |
| 24/7 professional monitoring | 24-7, around-the-clock |
| self-monitoring | self monitoring |
| month-to-month (before a noun: "a month-to-month plan") and month to month (after a verb: "you pay month to month") | |
| cellular backup | cell backup |
| app | application |
| technician | tech, installer (fine once, for variety) |
| upfront | up front, up-front |
| touchscreen | touch screen |
| two-way audio, two-way talk | two way |
| PIN code | pin code, Pin Code |
| glass break sensor | glassbreak, glass-break |
| setup (noun), set up (verb) | set-up |
| keypad, doorbell, base station | key pad, door bell, base-station |
| 4K, 2K | 4k, 2k |
| add-ons | add ons |
| internet | Internet |
| email | e-mail |
| website | web site |
| smartphone | smart phone |

### Abbreviations

- **Spell it out the first time,** with the short form after it: "Underwriters Laboratories (UL)", "Power over Ethernet (PoE)." After that, use the short form. Skip this for what every buyer knows: DIY, Wi-Fi, app, HD, TV.
- **No casual shortenings:** "info", "pics", "vids", "tech" (see Terms).
- **No "etc.", "e.g.", or "i.e."** Put "including" before a short list instead of ending it with "etc." Write "for example", "like", or "that is."

### Plain words

| Write | Not |
| --- | --- |
| use | utilize |
| buy, about, many, get, help, enough, before | purchase, approximately, numerous, obtain, assist, sufficient, prior to |
| people, home | individuals, residence |
| a number, "most", or "about half" | a lot of, lots of, many people (when the sources give a number) |
| the actual noun | thing, stuff |
| the company that | the company who |
| every | each and every |
| more | more and more |
| simple | simple and straightforward |
| result, bonus, history | end result, added bonus, past history |
| decide, install, protect | make a decision, do the installation, provide protection |

**Clichés:** cut them and say the plain thing. "Word to the wise", "can of worms", "like clockwork", "needless to say", "plain as day", "time is of the essence." The home security ones are worse, because every competitor uses them: "sleep soundly", "Fort Knox", "an extra set of eyes", "keep your loved ones safe."

### Sentences and paragraphs

- **Lead with the point.** The first sentence of a section answers its heading. The first sentence of a paragraph says what the paragraph is about. Details, conditions, and exceptions come after.
- **One idea per paragraph,** usually two or three sentences, never more than four.
- **Keep sentences short.** Most are under 20 words, and anything over 30 gets split. Vary the length so the rhythm doesn't go flat, and join two closely related ideas in one sentence instead of chopping them into fragments.
- **Main clause first, long conditions after.** "Get Cove if you rent and move every year or two", not "If you rent and move every year or two, get Cove." This also keeps "If you..." from opening sentence after sentence.
- **Keep the subject next to its verb.** Don't wedge a clause between them.
- **Use the active voice.** "The technician mounted the panel", not "The panel was mounted by the technician." Passive is fine when who did it doesn't matter.
- **Tense:** present for how a product works and what it costs ("Cove Plus costs $27.99 a month"), past for what happened in testing ("The install took me two hours").
- **Use the verb, not the noun made from it.** "Decide", not "make a decision". "Install", not "do the installation".
- **Cut glue words:** "There is" and "There are" at the start of a sentence, "that" when the sentence reads fine without it, and "just", "simply", "actually", "really", "very", and "start to."
- **Don't stack -ing words.** "A panel that needs drilling", not "a panel requiring drilling."
- **One "you" or "your" per phrase.** "Arm the system and check the cameras from your phone", not "you can arm your system and check your cameras from your phone."
- **Name the brand again instead of "it"** when a paragraph opens, or when two brands share the sentence.
- **Finish every comparison.** "Cheaper than Vivint", not just "cheaper." A "from" always has a "to", and the two ends are far enough apart to mean something: "from $20 to $45 a month."
- **"They" for an unnamed person:** the technician, the support rep, a reader.
- **Don't repeat a word** close together in the same sentence or the next one, unless it's a brand name or the term that keeps the meaning clear (Part 6 warns against cycling synonyms to avoid it).

### Prices

- **Plan prices are exact, with cents:** "$29.99 a month", "Cove Plus costs $27.99 a month."
- **Comparisons and asides round:** "about $30 a month", "$16 a month more", "about $100 less."
- **In prose, "a month" or "per month."** "Per month" is a common POP term, but Hemmingway overuses it, so alternate. In tables, write "$29.99/mo".
- **Upfront equipment costs are whole dollars when the source rounds them:** "The starter kit cost me $250."
- **Lead into a price so it carries a point.** Never drop costs in as a receipt ("The SimpliSafe system cost me $530 and the Vivint system cost me just over $1,000.").
- **Ranges use "to" in prose:** "$20 to $45 a month." A hyphen is fine in a table ("$20-$45/mo").
- **Annual plans show the monthly cost too:** "$99 a year, which works out to about $8.25 a month."
- **Never "/mo", "/month", or "monthly" after a price in prose.** Those are for tables.

### Numbers

- **Spell out one through nine,** numerals from 10 up: "two systems", "nine picks", "12 sensors."
- **Always use numerals** with prices, percentages, model numbers, and anything in a table: "$5", "75%", "2K resolution."
- **Contracts are written in months,** the way the companies write them: "a 36-month contract", "60 months." Add the years once if it helps: "a 36-month (three-year) contract."
- **Years are numerals:** 2026.
- **Headings always use numerals:** "Step 3: Pair The Keypad", "What 30 Days Of Video Costs."
- **A range that crosses 10 uses numerals for both ends:** "5 to 15 minutes."
- **Say what the number counts,** even when it seems implied: "it stores 30 days of video", not "it stores 30 days."
- **Percentages use the % sign:** "75%."
- **Short durations are spelled out:** "a three-year warranty", "six months." Contracts stay in numerals because they're written in months ("a 36-month contract").
- **Times of day are AP style:** "8 p.m.", "11 p.m. to 6 a.m.", never "8 PM" or "8pm."
- **Dates:** "Nov. 26, 2026" for a full date and "November 2026" for a month and year. In a full date, abbreviate Jan., Feb., Aug., Sept., Oct., Nov., and Dec., and spell out March through July.

### Punctuation

- **No em dashes (—) or en dashes (–)** anywhere in prose, including spaced hyphens and double hyphens used as dashes. Use a period, comma, or colon, or split the sentence. The one exception is the spaced hyphen allowed between a title's keyword and its hook ("ADT vs Ring - Which Is Better?").
- **No semicolons.**
- **No exclamation points.**
- **Straight quotes** ("...") and straight apostrophes, not curly ones.
- **Parentheses rarely,** about one per 300 words, and only for a short aside: an abbreviation, a unit, or a model name.
- **"vs" without a period,** lowercase in body text and headings: "ADT vs Ring."
- **Use the Oxford comma:** "cameras, sensors, and a keypad."
- **Periods and commas go inside quotation marks:** He called it "the easiest install I've done."
- **More than three commas in a sentence means split it.**

### Capitalization

- **Headings and titles use title case, with every word capitalized:** "Should You Get Cove Or ADT?", "What Cove Costs." Every word means every word, including short ones like "Or", "And", "The."
- **Body text uses sentence case.** No capitals for emphasis.
- **No ALL CAPS for emphasis.** Use italics ("you *don't* need a contract").

### Bold and italics

- **Bold real emphasis only:** a price, a contract length, a verdict. A brief may call for a set number of bold terms. Choose terms that deserve emphasis.
- **No bold labels at the start of list items,** with three exceptions:
  - The **Winner:** line that ends a comparison section
  - The **Get [system] if** lead-ins in a comparison conclusion
  - A short similarities or differences list where each item starts with its category ("**Contracts:** ...")
- **In how-to steps, bold the exact button or menu name** the reader taps: "Tap **Settings**, then **Arm Modes**." Don't bold the generic word (button, menu, tab), and don't put the name in quotes.
- **Italics** for emphasis that would otherwise be all caps, and sparingly.
- **Don't extend bold or italics to the punctuation next to the word.**

### Lists and tables

- **Use a list when the items are parallel** and the reader will scan them: steps, plans, "Get X if" situations. Otherwise use prose.
- **Use a number of items that fits the point.** Don't make every list three items.
- **Never a one- or two-item list.** Write it as a sentence. Past about seven items, split the list into groups or use a table. A best-of's ranked list of picks is the exception.
- **Introduce every list and table with a sentence** that says what it holds.
- **Keep list items parallel.** Every item starts the same way (all verbs, or all nouns), and every item is either a full sentence with a period or a fragment without one. Never a mix. Each item starts with a capital letter.
- **Items match their heading.** Under "What I Didn't Like", every item is a complaint.
- **Tables are Markdown tables.** Comparisons and best-of articles open their first section with an at-a-glance table.
- **No table of contents,** no "On this page" list, and no list of the article's own headings.

---

## Part 5: Article Anatomy

Every article is one of four types, and the type decides the shape of each part below.

| Type | Example keyword | What the reader wants |
| --- | --- | --- |
| Best-of | "best diy home security systems", "adt alternatives" | A ranked shortlist and which pick fits them |
| Review | "cove security review" | Whether this one system is worth buying |
| Comparison | "adt vs vivint" | Which of two systems to buy |
| Guide | "how to cancel adt", "does simplisafe work without wifi" | A direct answer or a set of steps |

Alternatives articles count as best-of. Anything that isn't a ranking, a single-product review, or an "X vs Y" is a guide. The outline for each type, with what goes in each section and how long it runs, is in `.claude/skills/blog-writer/references/outlines.md`.

### 5.1 Titles

An article has two titles when the article schema in `src/content.config.ts` has a `seoTitle` field. When it doesn't, the one `title` does both jobs: 60 characters at most, and the hook is optional.

**The SEO title** is what Google shows. It's usually the H1 title with the hook taken off.

1. The exact main keyword comes first. Nothing goes before it.
2. 60 characters at most, spaces included. Short is fine. Don't add "| SecureLiving".
3. The year depends on the type:
   - Reviews, comparisons, and best-of articles always carry it.
   - Guides carry it only when they're about prices or costs.
   - Write it as "of 2026", "2026's", or at the end of the keyword phrase ("Cove Security Review 2026", "Cove vs ADT 2026"). Never in parentheses and never followed by a colon.
4. No hook needed: "Cove Home Security Review 2026". A comparison can add the question: "Cove vs ADT 2026 - Which Is Better?"
5. Guides use the query itself: "How to Cancel ADT", "Does SimpliSafe Work Without WiFi?"

**The title (H1)** is the headline on the page.

1. The exact main keyword comes first.
2. Reviews, comparisons, and best-of articles carry the year, written the same way as in the SEO title: right after the keyword phrase ("Ring vs Cove 2026 - ...") or as "of 2026". The year never sits inside the hook.
3. Then one hook, after a spaced hyphen, a colon, or a comma. Pick the hook by type:
   - Review: proof of testing, with a number when the sources give one ("I Tested It for 30 Days", "Hands-On Review").
   - Comparison: the question ("Which Is Better?"), the proof ("I Tested Both"), or the trade-off ("Budget DIY or Premium Smart Home?").
   - Best-of: how many systems Ben tested ("9 Tested", "I Tested 5 Systems").
   - Guide: usually none. A short promise is fine when it's true ("It's Easier Than You Think").
4. Every hook is true. Use no invented number of systems, length of time, or credential.
5. Up to about 70 characters.
6. Don't reuse a template. Each title should differ in structure and hook from Ben's other titles of the same type. Take the angle from what this article actually says: its verdict, the price difference, how long Ben used the systems, or the buyer each system suits.

Examples (the testing details are illustrative):

| Type | SEO title | Title |
| --- | --- | --- |
| Review | SimpliSafe Review 2026 | SimpliSafe Review 2026 - I Tested It for 30 Days at Home |
| Comparison | ADT vs Ring 2026 - Which Is Better? | ADT vs Ring 2026 - Hands-Off Protection or DIY Savings? |
| Best-of | Best No-Contract Home Security Systems of 2026 | Best No-Contract Home Security Systems of 2026, 9 Tested |
| Guide | How to Cancel ADT | How to Cancel ADT Without Paying More Than You Have To |

### 5.2 Meta description

The meta description is the snippet Google shows under the title. Its one job is to earn the click, so it answers the searcher's question before they reach the page. (Adapted from The Blogsmith Style Guide's SEO checklist: "a meta description based on the keyword, under 155 characters.")

1. **Include the exact main keyword.** The full keyword phrase appears once, word for word and in order, with no words added inside it: "Cove vs Vivint" for "cove vs vivint", "best DIY home security systems" for "best diy home security systems", "how to cancel ADT" for "how to cancel adt". Capitalize brand names and abbreviations the way Part 4 writes them, and keep the keyword's own spelling ("wifi" stays "WiFi" when it's part of the keyword). Put it in the first sentence when it fits, and work it into the sentence as a subject or object, never as a label ("Cove vs Vivint comes down to price", not "Cove vs Vivint review:").
2. **Under 155 characters, spaces included.** Google cuts anything longer. Aim for 140 to 155 so the space isn't wasted.
3. **Bottom line up front.** The first sentence gives the answer: the verdict, the top pick, or the direct answer to a guide's question. No setup before it.
4. **One or two complete sentences,** ending in a period. No "Keyword:" labels, no fragments like "From $250.", and no lists without "and."
5. **Write with conviction, without absolutes.** State the verdict flatly, with no "might" or "could." But nothing is "perfect" or "the best ever."
6. **Prove it with one number:** a price, days tested, or systems tested. "I" is fine ("I tested both in my home").
7. **Add a caveat with "but" or "while"** on reviews and comparisons. It makes the description read as a review instead of an ad.
8. **Plain words.** Contractions are fine. Spell out any abbreviation a first-time buyer wouldn't know. No exclamation points and no dashes.
9. **Never talk about the page.** No "in this article", "learn more", "click here", or a question that restates the title.
10. **Never repeat the title or the subtitle word for word.** They're different sentences that agree.

Shapes that work for each type:

- Review: `My [keyword] found [strength], but [weakness]. [Price or testing detail].`
- Comparison: `[Keyword] comes down to [the deciding factor]: [A] [strength], while [B] [strength]. [Testing detail or price gap].` A and B are in the keyword's order, and the verdict is clear from the two strengths.
- Best-of: `[Pick 1] tops my list of the [keyword], with [pick 2] for [use] and [pick 3] for [use]. [How many tested].`
- Guide: `[Keyword] comes down to [the answer]. [The one condition or cost that changes it].`

The shapes are starting points. Any sentence that carries the exact keyword and follows the rules above works.

Examples (the testing details are illustrative):

- Review, "simplisafe review": My SimpliSafe review found it sets up in about 30 minutes with no contract, but its cameras trail Ring and Arlo. I tested the $250 kit for 30 days.
- Comparison, "cove vs vivint": Cove vs Vivint comes down to price: Cove covers core security for less, while Vivint wins on cameras and smart home. I pay $16 more a month for Vivint.
- Best-of, "best diy home security systems": SimpliSafe tops my list of the best DIY home security systems, with Cove for tight budgets and Ring for cameras. I tested nine systems in my own home.
- Guide, "how to cancel adt": How to cancel ADT comes down to one phone call, and the fee is 75% of what's left on your contract. Cancel in the first six months for a full refund.

### 5.3 Subtitle

The subtitle is the answer in one sentence, shown under the title.

**Reviews, comparisons, and best-of articles:** 13 to 22 words. It gives the verdict, the single biggest reason, and the main caveat if there is one.

- Give one reason per brand, never a list of features.
- Prefer broad judgments ("better equipment", "easier to use") to specs and prices. Numbers wait for paragraph 2.
- Join the two sides with "but" or "while."
- It can open with the testing ("I installed both in my home and found...") as long as it ends on the verdict.
- Lean on what the reader already knows. When a brand is known for one thing, give it that credit, then turn to the other brand.
- It's a flat statement. Never a question, a tease, or a line about the article.

Good:

- I installed both in my home and found Vivint was the better system, while SimpliSafe cost less each month.
- Ring has some of the best video doorbell cameras, but Cove has the better all-round home security system.
- SimpliSafe is still the easiest DIY system to live with, but its cameras lag behind Ring and Arlo.

Bad:

- Which home security system is right for you? *(a question, no answer)*
- I tested the top security cameras of 2026. *(describes the article)*
- Vivint is the better system thanks to its touchscreen panel, smoother cameras, and smart home control; SimpliSafe is cheaper each month. *(a feature list, and a semicolon)*

**Guides:** 10 to 18 words. It gives the answer when the keyword is a question ("SimpliSafe keeps working without Wi-Fi as long as you pay for a monitoring plan with cellular backup."). It's a plain promise when the keyword is a how-to ("You can cancel ADT in one phone call, but the timing decides what it costs you.").

### 5.4 Intro

The intro runs from the subtitle to the first H2: two or three short paragraphs, plus an optional one-line hand-off. Nothing else goes there: no heading, no bullet list, no TL;DR box, and no callout. The shape is adapted from how Security.org opens its articles: a hook, proof with the verdict, the other side, then a hand-off.

| Type | Hook | Proof and verdict | The other side | Total |
| --- | --- | --- | --- | --- |
| Comparison | 30 to 60 words | 30 to 60 words | 15 to 40 words | 90 to 160 |
| Review | 30 to 60 words | 30 to 70 words | 15 to 40 words | 90 to 160 |
| Best-of | 30 to 60 words | 40 to 80 words | None | 80 to 150 |
| Guide | 40 to 80 words (the answer) | 30 to 70 words (what changes it) | None | 80 to 150 |

The hand-off line counts toward the total.

**What each part does:**

1. **The hook (paragraph 1).** Name the product or brands in the first sentence. Give the reader one reason to care, using the hook menu below. Two to four sentences, with no numbers and no feature lists. It can end on the question the article settles, written as a statement ("I wanted to know whether Vivint's extra cost actually buys a better system.").
2. **Proof and verdict (paragraph 2).** Say what Ben did, with numbers that make a point: what he paid, how long he lived with it, how many systems he tested. Then give the pick in one plain sentence ("After living with both, I like Vivint more.") and its standout reason. Don't hold the pick back for the end. The subtitle already gave it away.
3. **The other side (paragraph 3, comparisons and reviews).** On a comparison, give the losing system its due ("But Cove is good, too.") with its real strength. On a review, give one honest caveat: the main limit, and who should look elsewhere. One to three sentences.
4. **The hand-off (optional).** One short line that sends the reader into the article and names the testing or the comparison: "Here's how the two compared." "Here's what I found after a month with it." Use at most one. Never "Let's dig in", "In this article", or "Read on."

**Hook menu.** Pick the one that fits the article:

| Type | Hook | Example |
| --- | --- | --- |
| Comparison | The two brands' positions, then the question the article settles | "Cove and Vivint sit at opposite ends of home security." |
| Review | The brand's position or its promise | "SimpliSafe built its name on a fast setup and no-contract monitoring." |
| Best-of | The reader's problem, then that it can be solved | "Good home security doesn't have to come with a three-year contract." |
| Alternatives | A tension line about the leader | "Vivint earns its spot on my list. But it isn't the right fit for everyone." |
| Guide | The reader's situation, or a quick scene in second person | "Canceling ADT isn't complicated, but ADT doesn't make it obvious either." |
| Safety | Empathy, stated plainly, with no jokes | "A break-in is one of the worst things that can happen at home." |

**By type:**

- **Comparison:** the hook says why these two are worth comparing, usually because they take very different approaches. Paragraph 2 says Ben bought and tested both, then names the winner. Paragraph 3 gives the other system its due.
- **Review:** paragraph 2 can say in one sentence who the system suits. Paragraph 3 is the caveat, and it points somewhere when it can ("If video matters most to you, Ring is the better buy.").
- **Best-of:** paragraph 2 says how many systems Ben tested, names the top pick and why, then the one or two runners-up and who they suit. The hand-off is usually "Here's what sets each one apart."
- **Guide:** nothing is held back.
  - Paragraph 1 opens on the reader's situation and gives the answer in a sentence they could stop on. Numbers are welcome when they are the answer.
  - Paragraph 2 says what changes the answer (the condition, the fee, the deadline) and what the rest of the guide settles. That's the one place a line about the article is allowed.

**Never:**

- Open with the category ("Home security is important...", "There are a lot of great systems to choose from...")
- Open with a question. The hook may end on the question the article settles, written as a statement.
- Restate the subtitle as the first sentence
- List the features or categories compared ("I compared the keypads, cameras, apps, and smart home support")
- Stack facts, or tack trailing "which..." or "along with..." clauses onto a sentence. But do join two closely related ideas instead of splitting them into choppy sentences.
- Hold the pick back on a review, comparison, or best-of, or answer your own question with "it depends"
- Use two hand-off lines

Good comparison intro:

> Cove and Vivint sit at opposite ends of home security. Cove is a budget system you install yourself, and Vivint is a premium system a technician installs for you. I wanted to know whether Vivint's extra cost actually buys a better system.
>
> I bought both myself, paying $250 for Cove and a little over $1,000 for Vivint, and installed them in my home. After living with both, I like Vivint more. Its cameras are clearer, and one app runs my alarm, door lock, and thermostat.
>
> But Cove is good, too. It still gives you two-way voice and professional monitoring, and it costs me $16 less a month than Vivint.
>
> Here's how the two compared.

Good review intro (the testing details are illustrative):

> SimpliSafe built its name on a fast setup and no-contract monitoring. I wanted to know if that's still enough now that Ring and Arlo ship better cameras for less money.
>
> I tripped every sensor, tested the outdoor camera at night, and called the monitoring center twice to see how fast a real person picks up. After a month with the $250 starter kit, I'd still recommend SimpliSafe to anyone who wants easy, no-contract security.
>
> Its cameras are the weak spot, though. If video matters most to you, Ring is the better buy.
>
> Here's what I found after a month with it.

Good guide intro:

> Canceling ADT isn't complicated, but ADT doesn't make it obvious either. There's no cancel button in the app or on the website. You call, you ask for the cancellation department, and you confirm it in writing. The call itself is the easy part.
>
> What it costs depends on where you are in your contract. Cancel early and ADT bills you for most of what's left, and that can run into the hundreds. Below are the steps in order, what the fee comes to at each point in a contract, and the two ways I know of to get out without paying it.

Bad (opens on the category, describes the article, and gives no proof or pick):

> There are a lot of great home security systems to choose from, but two of my favorites are the Cove security system and the Vivint security system.
>
> In this article, I'm going to compare the two systems side by side so that you can figure out which one is a better fit for you.

Bad (packed with facts and lists what was compared):

> Cove and Ring are both DIY home security systems with cheap professional monitoring, cellular backup, and no contract. Once I lined up the same coverage, the monthly bills landed about $3 apart, which leaves the equipment to settle it, along with whether you already have Ring gear on your house.

### 5.5 Headings

1. **Length:** H2s are 3 to 6 words, or up to 8 on a best-of where the category name is long. H3s are 1 to 4 words.
2. **A heading names what the section holds,** specifically enough to make sense on its own: "Cove Monitoring Plans", "Installing Vivint", "ADT vs Ring Cameras", "What Cove Costs." "Cove Camera Quality", not "Quality."
3. **Put the brand or the "X vs Y" phrase in about half the H2s,** not every one.
4. **Questions are for sections that answer one.** At most one H2 in five is a question, or one in four on a guide, where "How", "What", "Is", and "Does" headings match searches. H3s are almost never questions. The conclusion and FAQ don't count toward this.
5. **H3s name a thing:** a device ("Motion Sensor"), a plan ("Cove Plus"), a category ("Contracts"), or a step ("Step 2: Mount The Sensors").
6. **First-person and action headings fit reviews:** "My Installation Experience", "What I Didn't Like."
7. **No "Name: Description" headings** ("Cove: Best For Renters"). Write "Cove For Renters." "Step 1:" in a how-to is the only exception.
8. **No sentences posing as headings,** no headings written for effect ("The Decision, On One Screen"), no emojis, and no arrows.
9. **Don't open a section by restating its heading.**
10. **H2 and H3 only.** Never H4. A section that needs a fourth level is probably its own article.
11. **Put text between an H2 and its first H3:** at least one sentence that leads into the subsections.
12. **Don't count a section's contents in its heading** ("7 Tips For Installing Cove"). A heading like that reads like an article inside the article. Step headings are the exception.
13. **No heading for a section shorter than about three sentences.** Fold it into a neighboring section or make it a list item.
14. **The first H2 is never a definition** ("What Is Professional Monitoring?"). Too many articles open that way. Define the topic in the intro, or in a later section named for how it works ("How Professional Monitoring Works").
15. **The year goes in the title, not in subheadings.** A dated heading goes stale before the article does. A best-of's ranked-list H2 is the one exception.
16. **One idea per heading.** Never two statements joined by a comma ("What Happens To The Equipment, And What To Switch To"). Pick the one the section is about, or split the section. (Ben's Preferences, Part 7.)

Typical H2 counts when no brief sets them: comparisons 6 to 9, best-of 8 or 9, reviews 10 to 12, guides about 7.

### 5.6 Section verdicts and tips

- **Comparison sections end on a verdict line:** "**Winner:** Cove. Its cameras..." It names the winner, or says it's a draw, with one sentence on why. A draw is a fine answer. The section verdicts should add up to the overall verdict. If they don't, say why.
- **Tips:** two to four per article, one to three sentences each. A tip is a way to save money, a setup mistake to avoid, or something Ben learned the hard way. They become callout boxes.

### 5.7 Conclusion

Every article ends with a conclusion: the last H2 before the FAQ.

| Type | Length | Shape |
| --- | --- | --- |
| Comparison | 120 to 180 words | The winner, what the other system does better, then who should get each |
| Review | 120 to 200 words | The verdict, who it fits, who should look elsewhere and at what |
| Best-of | 90 to 140 words | The top two or three picks, one buyer type each |
| Guide | 60 to 120 words | The answer again in one paragraph, and the one next step |

1. **The first sentence is the answer.** "Vivint is the better system." No recap and no "After comparing the two..."
2. **Say who each option is for,** tied to a situation: a budget, renting, wanting someone else to install it.
3. **End on a recommendation for a specific reader, or on the next step.** Never end on a send-off: "you can't go wrong either way", "it's up to you", "both are great options", "stay safe", "peace of mind", "I hope this helped." Even a tie names who should get which.
   - Pointing readers that neither pick fits to an alternative is a good last line too, with an internal link to the best-of or alternatives article ("If neither one fits, my list of the best Vivint alternatives has more options.").
4. **Nothing new.** Every fact in the conclusion already appeared in the body.
5. **Links go here:** the affiliate link for each recommended system, and the internal link to each brand's review.

By type:

- **Comparison:** the winner, then the other system's biggest strength, then "Get [A] if" and "Get [B] if" lists of three or four situations each ("You want professional installation", not a feature name).
- **Review:** worth it or not and for whom, the strongest point for and against, then who should look elsewhere and at what.
- **Best-of:** the top pick and why in one sentence, then picks two and three with their buyers. Don't re-rank the list.
- **Guide:** one paragraph with the answer, then the next step. If the next step is buying something, name the recommendation.

A question with the keyword makes a good conclusion heading: "Should You Get Cove Or ADT?", "Is Vivint Worth It?" On guides, "The Bottom Line" works too.

### 5.8 FAQ

The FAQ comes last, under "Frequently Asked Questions." Each answer is two to four sentences, and the first one answers the question directly, echoing its subject so the answer stands alone: "Yes, Cove requires a monitoring plan for cellular backup", not "Yes, it does." Answer only what the sources support. Skip a question rather than guess.

### 5.9 Images and captions

- **Use only photos that match what the paragraph says.**
- **Write captions in first person** about what the photo shows from the testing ("The equipment that came in my Cove order."), not as labels.
- **Each article's featured image is unique** across the site.
- **Place an image after its heading,** next to the paragraph that talks about it. Never directly above a heading.
- **Alt text says what's in the photo** in under 125 characters. Work in the keyword only where it honestly describes the photo.

### 5.10 Links (editorial rules)

The mechanics are in the internal-linker skill. These are the rules for how links read.

- **Link to Ben's articles wherever a link helps the reader,** once per destination.
- **Anchors are two to five words already in the sentence,** close to the target's main keyword: "my Ring review", "the best ADT alternatives." Never "click here" or "this article."
- **Natural lead-ins:** "as I found in my Cove review", "when I compared Cove and Vivint."
- **No links in headings, table headers, or FAQ questions.**
- **Keep internal and affiliate links in separate sentences.**
- **No links out to competitor review sites.** Link to a manufacturer only through its affiliate link.
- **Never use this article's own main keyword as the anchor** for a link to another page. It tells Google the other page is the answer.
- **Link the words only.** No punctuation or spaces inside the link.
- **When a fact needs proof, link the original source:** the report, not an article about it. Never Wikipedia, other user-editable sites, or syndicated copies.
- **Strip tracking parameters** (UTM tags and the like) from non-affiliate URLs. Never edit an affiliate URL.

---

## Part 6: Patterns To Avoid

These are habits that make writing sound generated. The full catalog, with before-and-after examples, is in `.claude/skills/blog-writer/references/writing-rules.md` (§1 to §29). This section is the short form, with the site's exceptions already folded in.

**Cut on sight:**

- "Not X but Y", "it's not just X, it's Y", and "X rather than Y" when nobody believed X (§1)
- One-line closers that restate the paragraph: "That's the real win.", "That matters." Also rows of dramatic fragments (§2)
- Sayings that sound deep: "the real question is", "at its core", "what really matters" (§3)
- Run-ups: "Let's dive in", "Here's the thing", "Here's what you need to know", "Honestly?", "The bottom line?". The one intro hand-off in 5.4 is allowed (§4)
- Arguing with no one: "Don't get me wrong", "To be clear", "You might think... but" (§5)
- Chatbot residue: "I hope this helps", "Great question" (§22)
- Writing about the article: "In this article", "the table below compares", "keep reading to find out" (§25). A guide's intro paragraph 2 is the one exception (5.4)
- Clichés, and words that talk down to the reader: see Part 4, "Plain words" and Part 1, "Who's reading"
- "etc.", "e.g.", and "i.e." (Part 4, "Abbreviations")
- Vague time: "this year", "recently", "these days" (Part 2, rule 10)

**Watch for, and fix when they pile up:**

- Things grouped in threes by habit (§6)
- The same opening word on sentence after sentence (§7)
- Stacked hedges: "could potentially", "might arguably" (§9)
- "Serves as", "boasts", "features", "offers" where "is", "has", or "costs" works (§18)
- Synonym cycling: calling the system "the setup", "the kit", then "the package" to avoid repeating a word (§27)
- Filler: "in order to", "due to the fact that", "has the ability to", "each and every", "more and more" (§29)
- Passive voice, "There is" and "There are" openers, and vague amounts like "a lot of" (Part 4, "Sentences and paragraphs")
- Hype that stands in for a reason: "top-tier", "state-of-the-art", "incredibly", "must-have" (§16)
- Inflated significance: "plays a key role", "raises the bar", "next level" (§13)
- -ing riders bolted onto a fact: ", ensuring...", ", highlighting..." (§15)
- Hyphens after the noun: "the app is well-designed" (§10)
- Unnamed authorities: "experts say", "studies show" (§17, Part 2 rule 13)
- Notes about missing information: "based on available information" (§23)
- Sentence after sentence that starts "If you" (Part 1)
- One-line "That's..." or "It's..." paragraphs that restate the one above (§2)
- Spelled-out forms where Ben would contract: "do not", "it is" (Part 1)
- Absolutes: "perfect", "foolproof", "flawless" (Part 2, rule 9)

**Words to avoid:** utilize, additionally, crucial, delve, enhance, robust, seamless, pivotal, landscape, showcase, testament, underscore, vibrant, game-changer, elevate, unlock, comprehensive, cutting-edge, meticulous, intricate, valuable, key (as an adjective), and "peace of mind" unless Ben said it.

**Where the site bends the catalog:**

- **Headings use title case** (§20 would lowercase them).
- **Three bold labels are allowed** (§19): see "Bold and italics" in Part 4.
- **One hand-off line may end an intro** (§4): see 5.4.
- **The pitch stays** (§16): replace empty adjectives with the concrete reason to buy. Don't remove the recommendation.

---

## Part 7: Ben's Preferences

These rules come from Ben's feedback on past articles. They beat every rule in Parts 1 to 6, but never Part 2. Each entry is one checkable rule plus a short example. When a rule can be caught by a pattern (a phrase, a word, a punctuation habit), also add it to the closest Vale rule in `styles/SecureLiving/`.

### Do

- **Label table rows with short nouns, not phrases.** From Ben's feedback on cove-vs-vivint: "Upfront Cost", "Monthly Cost", "Monitoring Connection", not "What I Paid Upfront", "What I Pay Each Month", or "How It Reaches The Monitoring Station." When the numbers are Ben's own, say so in the sentence before the table ("The costs are what I paid for mine").

### Don't

- **Don't join two statements with a comma in a heading.** From Ben's comment on how-to-cancel-adt: "Avoid these double statements with a comma in the headers." Not "What Happens To The Equipment, And What To Switch To." Write "What Happens To The Equipment." Vale's `HeadingComma` rule catches it.
