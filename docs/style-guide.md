# SecureLiving Style Guide

This is the house style for every article on secureliving.com. It applies to anyone writing or editing for the site: Ben, a hired writer, or an AI model. The skills in `.claude/skills/` follow it and don't repeat it. When a skill and this guide disagree, this guide wins and the skill gets fixed.

What lives here: how the site sounds, what it will and won't say, how words, numbers, and names are written, and what each part of an article has to do. What lives in the skills: the process. That means packets, briefs, which model writes what, components, link mechanics, and the checks before handover.

**Sources.** Parts of this guide are adapted from The Blogsmith Style Guide and from Maddy Osman's *Writing for Humans and Robots: The New Rules of Content Style* (2022), which explains the reasoning behind it. Reading notes on the book, with each suggestion marked as adopted, changed, or rejected, are in `docs/writing-for-humans-and-robots-notes.md`. Blogsmith writes in "we" and "you" for client blogs, so some of its rules don't fit a site where Ben speaks as "I". Where they disagree with this guide, this guide wins. Don't bring a Blogsmith rule back in without changing it here first.

**Fallbacks.** Write in US English. When this guide doesn't cover something, follow the AP Stylebook, and check spelling against Merriam-Webster. When a question is about what Google rewards, Google's Search Quality Rater Guidelines are the reference.

**Contents:** Part 1 Voice · Part 2 Facts And Honesty · Part 3 Selling Honestly · Part 4 Words And Mechanics · Part 5 Article Anatomy · Part 6 Patterns To Avoid · Part 7 Ben's Preferences · Part 8 Self-Editing · Changelog

**How it's enforced:**

| Part | Enforced by |
| --- | --- |
| Words, spelling, and punctuation (Parts 4 and 6) | Vale, with the rules in `styles/SecureLiving/` and the accepted brand and product names in `styles/config/vocabularies/SecureLiving/accept.txt`. Run `npm run lint:prose`, or `node tools/vale/run.mjs <file>`. |
| Lengths and counts (Part 5), plus sentence length, paragraph length, short lists, and reading level (Part 4) | `node tools/review/check.mjs <file>` |
| Everything else | The article-reviewer skill |

When you change a rule here, change the Vale rule or the check script that enforces it, and `.claude/skills/blog-writer/hemmingway-system-prompt.md` if Hemmingway needs to know. Then add a line to the changelog at the bottom.

**Order of authority** when two rules conflict:

1. **Facts** (Part 2). Nothing overrides these. Never invent anything to satisfy another rule.
2. **Ben's Preferences** (Part 7), learned from his comments on past articles.
3. Everything else in this guide.
4. `.claude/skills/blog-writer/references/writing-rules.md`, the full catalog of AI writing patterns with examples. Part 6 of this guide says where the site bends those rules.

**What the site is for.** SecureLiving helps people choose a home security system based on what Ben found when he bought, installed, and lived with it. The site earns affiliate commissions when readers buy, so every article has two jobs: help the reader make the right choice, and make the system that fits them easy to buy. Honesty comes first, because the second job only works if readers trust the first.

---

## Part 1: Voice

### Who's talking

Every article is Ben talking. He buys, installs, and lives with each system he covers, and he makes a YouTube video about it. Write in first person singular: plain, direct, a little casual.

- **"I", never "we", "our team", or "our experts."** This applies in titles, meta descriptions, captions, and tables too: "I Tested Both", "My SimpliSafe review".
- **Contractions are fine.** "It's", "doesn't", "I'd".
- **Talk to the reader as "you."** Name their situation: "If ADT's bill is the reason you're leaving..."
- **Every "I" lands on "you."** A section that's only about Ben's experience, with nothing on what it means for the reader, loses them. Say what happened, then what it means for them.
- **Write for the page, not the video.** Never "in this video", "link in the description", "leave a comment", "catch you in the next one."

**Tone.** On the Nielsen Norman Group's four tone dimensions, SecureLiving is:

| Dimension | Where Ben sits |
| --- | --- |
| Funny or serious | Mostly serious. A light line is fine. Safety topics are fully serious. |
| Formal or casual | Casual. Contractions, plain words, short sentences. |
| Respectful or irreverent | Respectful, toward the reader and toward the brands. Criticize with facts. |
| Enthusiastic or matter-of-fact | Matter-of-fact. Let the specifics carry the enthusiasm. |

### Who's reading

Every article is written to one reader: the person searching the keyword, in the situation that made them search. A packet's `searchers-intent.md` describes them when it exists. When it doesn't, assume someone shopping for a home security system for the first time or switching from one they have. They own or rent, they care what it costs each month, and they aren't technical.

- **Answer their main reason first.** Before any background.
- **Serve the dominant meaning of the keyword.** Many keywords mean different things to different searchers. Answer what most of them mean first, cover a common second meaning if there's room, and skip the rare ones. What already ranks for the keyword shows which meaning dominates.
- **The reader is the hero, and their problem is the villain.** Frame each article around the reader's problem: a contract they want out of, a package thief, a bill that's too high. Ben is the guide, and his testing is the evidence.
- **Tie each recommendation to the reason it solves.** "You keep the same cameras and app features, minus the contract."
- **Cut what they already know.** Someone searching "ADT alternatives" knows what ADT is.
- **Never list the reader's reasons back to them.** No "You might be here because..." section. The reasons shape what each section says.
- **Write at an eighth grade reading level or lower.** Use short, familiar words and short sentences. Pick the concrete word over the abstract one and the short word over the long one. The check script reports the grade and warns above 9. Google doesn't rank on reading level, but easier pages keep readers longer and convert better.
- **Explain jargon once, in passing.** The first time a term a first-time buyer might not know shows up (cellular backup, professional monitoring, Z-Wave), say what it does in a clause: "cellular backup, which keeps the alarm talking to the monitoring center when your internet goes down." Don't explain the brand they searched for.
- **Don't talk down.** No "obviously", "of course", "clearly", "needless to say", or "everyone knows." If it were obvious, they wouldn't be reading.
- **Write for a phone.** Most readers are on one. Short paragraphs and short tables matter more on a small screen.

### How Ben sounds

Security.org and SafeHome.org are the model for structure and for showing the testing. They aren't the model for wording. Their "we", "Let's dive in", exclamation points, and phrases like "genuinely differentiated" don't belong here.

- **Say what happened, then advise.** "It took me about two hours, mostly because the outdoor camera was slow to connect" does more than "If you want an easy install, this is a good choice." Too many sentences that start "If you..." turn an article into a brochure.
- **Put a first-hand moment in every major section.** It needs something concrete: minutes, a device count, a price Ben paid, something that went wrong. This is also why the site ranks. Google's quality guidelines reward first-hand experience, and Ben's measurements (install time, how loud the siren was, how long the monitoring center took to answer) are original data nobody else has.
- **Give each section a small arc.** The problem, what Ben tried, what happened, what it means for you.
- **React.** "That surprised me." "I didn't love that." "Unfortunately." A plain reaction after a fact makes a review read like one person's experience.
- **Give the losing side its due.** "But Cove is good, too." It reads as honest, and it sells the second system to the reader it fits.
- **Keep the complaints.** They make the praise believable.
- **Name the flaw, then point somewhere.** State it plainly, then say what it means for the reader or which system to look at instead: "The cameras trail Ring's. If video matters most, Ring is the better buy."
- **Criticize a brand with facts, not adjectives.** Name the incident, the date, or the source (a settlement, a recall, a price hike), never "shady" or "terrible."
- **Measure against a rival.** Benchmark a price or feature against a system Ben has reviewed: "$10 a month less than SimpliSafe's comparable plan."
- **Safety topics drop the jokes.** On break-ins, fires, and carbon monoxide, write plain instructions with empathy. Never use fear to sell.
- **Prove testing with an action, not a credential.** "I tripped the alarm to gauge the volume", never "expert tested."
- **Write with conviction.** When the sources back a claim, state it. Save "probably", "likely", and "maybe" for things Ben really isn't sure about, and then say why.
- **Give advice as an instruction.** "Put the base station near the middle of the house", not "You may want to consider placing the base station..." Offer options only when there really are options.
- **Slang sparingly, and only words Ben would use.** Never force a trendy word.
- **Read it out loud.** If a sentence sounds like writing instead of Ben talking, rewrite it.

### Inclusive language

- **Use "they" for any person whose gender isn't known:** a reader, a technician, a support rep, a neighbor. Never "he or she" or a default "he."
- **Put the person first:** "a person who is deaf", "older adults", "people experiencing homelessness." Prefer "older" or "aging" to "old" or "elderly" for people.
- **Use neutral words for relationships and accusations:** "partner", not "boyfriend" or "girlfriend", unless it matters to the point. "Reported" or "charged", not "accused", for a crime nobody has been convicted of.

---

## Part 2: Facts And Honesty

These rules beat every other rule in this guide.

1. **Every first-hand detail is real.** Each one comes from Ben's transcript, his notes, or his existing articles. If a section has none, write it from the facts and flag the gap for Ben. Never invent an experience, a test, a time span, or a number of systems tested.
2. **Every fact has a source.** Prices, numbers, dates, promotions, coupon codes, and product claims come from the transcript, the notes, the company `.yaml` files in `src/content/companies/`, or Ben's existing articles. The yaml files are the most reliable source for company data. A company's answer to Ben through live chat, email, or a support call counts as a source when it's in his notes. It's also a good first-hand moment ("When I asked Cove's support team about the fee...").
3. **When sources disagree,** Ben's notes beat the transcript, and the transcript beats everything else. Anything Ben says in the conversation beats all of them.
4. **Promotions are dated.** Present a deal as what was running when Ben recorded: "When I recorded my video, Vivint was running..."
5. **Unknowns stay unknown.** Say what Ben does know. Write `[PLACEHOLDER]` where a required detail is missing, and flag it. Never fill a gap with a plausible guess.
6. **Competitor review sites are research only.** Never link to them, cite them, or copy their sentences, tables, images, opinions, test results, or section order. Build the outline from Ben's testing, not from the top-ranking article's headings. If headings end up close to a top-ranking article's, reorder them, cut the ones that mirror it, and add sections only Ben's testing can fill.
7. **Brands Ben hasn't tested** are mentioned only to say they aren't ranked here, unless the sources support more.
8. **The article never contradicts itself.** If one section makes a flat claim ("every system here needs Wi-Fi"), no later section lists exceptions to it. Before handover, check that the verdicts, prices, and "best for" calls agree everywhere they appear, including the meta description, subtitle, intro, tables, and conclusion.
9. **No absolutes the sources can't back.** Nothing is "perfect", "foolproof", "flawless", or "100% secure."
10. **Name the time.** Write "in 2026" or "since 2024", never "this year", "recently", "these days", or "in the past 18 months." The article has to read right a year from now. Promotions are the one exception, dated to the recording (rule 4).
11. **Outside statistics are rare, sourced, and checked.** When Ben's notes include a crime statistic or a survey:
    - The sentence names who ran it and the year, and links the original report, with the organization or study name as the anchor: "A 2025 [FBI report](...) found..." Never link a news article about the report.
    - Give the sample size when it's a survey and the source gives one: "Ring surveyed 2,000 homeowners and found..."
    - Say so when the source sells security.
    - Nothing older than three years. Tech and smart home figures, such as adoption rates or device specs, are two years at most.
    - Trace the number to the organization that first published it, and confirm it in a second trustworthy place when you can. Home security statistics are often misquoted. "A burglary every X seconds" figures get passed between sites with the source lost along the way. If you can't trace a number, drop it.
12. **The site never contradicts itself either.** A fact that appears in several articles (a contract length, a monitoring price, a cancellation fee) says the same thing in each one. The company `.yaml` file is the tiebreaker. When a fact changes, fix it in every article that states it.
13. **No unnamed authorities.** Never "experts say", "studies show", "many customers report", or "expert-tested." Name the source and what it said, or use what Ben saw himself.
14. **Quote reviews and companies honestly.** Paraphrase a company's website and link it rather than pasting its copy. When quoting a customer review, give the reviewer as shown (first name and last initial), the platform, and the month and year. Never edit a quote to change what it says.
15. **Don't hide the business model.** The affiliate disclosure is part of the article layout and stays. Never call the site independent of the companies it earns from, and never let a commission decide a verdict.

---

## Part 3: Selling Honestly

The site earns affiliate commissions, so every article should help the reader decide and make them want the system that fits them. Not every system is right for everyone.

- **Keep the pitch.** Recommendations, calls to action, affiliate links, and deal mentions stay in, including during a cleanup or humanize pass.
- **Say who each system suits,** and who should look elsewhere.
- **Persuade with specifics, not adjectives.** Use the price, the feature, the contract term, or who it fits, never "stunning", "top-notch", "renowned", or "game-changer."
- **Sell the benefit, not the feature.** Say what a feature does for the reader: "cellular backup, so the alarm still reaches the monitoring center when your Wi-Fi drops", not just "cellular backup."
- **Match the push to the search.** Reviews and comparisons are for readers still deciding: help them decide, then recommend. Pricing, deal, and coupon searches come from readers ready to buy: lead with the number and the offer. Guides answer a question: recommend a system only when it's the natural next step.
- **One clear next step per recommendation.** A comparison gets one call to action per system, tied to its "Get X if" list. A review or guide gets one main call to action. Don't stack competing offers for the same system.
- **Write calls to action directly.** Use a strong verb and say what the reader gets: "Get Cove's starter kit with no contract", not "Feel free to check out Cove." Name the plan or deal when the sources support it, dated per Part 2, rule 4. Never use fear ("Don't wait until it's too late").
- **No "peace of mind"** unless Ben said it, and never as a closing line.
- **The reader is ready to buy in the conclusion** and after a brand's section in a best-of. That's where affiliate links go.

---

## Part 4: Words And Mechanics

### Brand and product names

Write brands the way they're written here, every time. For a brand not listed, copy the styling from the company's own site, its footer, and its social accounts, then add it to the table and to Vale's `accept.txt`.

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

Products and plans keep the company's own capitalization: Virtual Guard, Cove Plus, Cove Basic, the Vivint Smart Hub, the SimpliSafe Base Station. Generic parts are lowercase: base station, keypad, panel, motion sensor, entry sensor, video doorbell. Write plan and product names plain, not in bold or quotes.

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
| website | web site, site (except "this site" for SecureLiving) |
| smartphone | smart phone |
| homepage | home page |
| affordable, budget, low-cost | cheap (except in a keyword like "cheap home security") |

### Abbreviations

- **Spell it out the first time,** with the short form after it: "Underwriters Laboratories (UL)", "Power over Ethernet (PoE)." After that, use the short form. Skip this for what every buyer knows: DIY, Wi-Fi, app, HD, TV.
- **A plural term gets a plural short form:** "calls to action (CTAs)."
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
| besides | aside from |
| several, a range of, many | a host of |
| lets you, works with | allows you to (when it reads stiff) |
| one strong word: "thrilled", "tiny", "loud" | a weak word plus an adverb: "very excited", "really small", "super loud" |

**Clichés:** cut them and say the plain thing. "Word to the wise", "can of worms", "like clockwork", "needless to say", "plain as day", "time is of the essence", "day in, day out", "get your feet wet", "I beg to differ", "scared to death", "wet behind the ears." The home security ones are worse, because every competitor uses them: "sleep soundly", "Fort Knox", "an extra set of eyes", "keep your loved ones safe."

### Sentences and paragraphs

- **Lead with the point.** The first sentence of a section answers its heading. The first sentence of a paragraph says what the paragraph is about. Details, conditions, and exceptions come after.
- **One idea per paragraph,** usually two or three sentences, never more than four. On a phone, a paragraph should fit on the screen without scrolling. A one-sentence paragraph is fine for emphasis when it adds something new. It's not fine when it restates the paragraph above (Part 6).
- **Keep sentences short.** Most are under 20 words, and anything over 30 gets split. Vary the length so the rhythm doesn't go flat, and join two closely related ideas in one sentence instead of chopping them into fragments. A single fragment for emphasis is fine. A row of them isn't.
- **Main clause first, long conditions after.** "Get Cove if you rent and move every year or two", not "If you rent and move every year or two, get Cove." This also keeps "If you..." from opening sentence after sentence.
- **Keep the subject next to its verb.** Don't wedge a clause between them.
- **Use the active voice.** "The technician mounted the panel", not "The panel was mounted by the technician." Passive is fine when who did it doesn't matter.
- **Tense:** present for how a product works and what it costs ("Cove Plus costs $27.99 a month"), past for what happened in testing ("The install took me two hours").
- **Use the verb, not the noun made from it.** "Decide", not "make a decision". "Install", not "do the installation".
- **Cut glue words:** "There is" and "There are" at the start of a sentence, "that" when the sentence reads fine without it, and "just", "simply", "actually", "really", "very", "start to", "thankfully", "fortunately", and "luckily." "However" and "So" at the start of a sentence usually go too. "Unfortunately." as one of Ben's reactions is fine (Part 1).
- **Starting with "And", "But", or "Or" is fine,** now and then, to link to the sentence before. So is ending a sentence with a preposition when that's how Ben would say it.
- **Don't stack -ing words.** "A panel that needs drilling", not "a panel requiring drilling."
- **One "you" or "your" per phrase.** "Arm the system and check the cameras from your phone", not "you can arm your system and check your cameras from your phone."
- **Name the brand again instead of "it"** when a paragraph opens, or when two brands share the sentence. Every paragraph about a brand names it at least once, so each paragraph makes sense on its own. To check, read the paragraph alone and see if "it" is clear.
- **Never end a sentence on a vague "it" or "ones."** Name the thing: "That's how to reset the keypad", not "That's how to do it." "The cheaper cameras and the ones with 2K video" becomes "the cheaper cameras and those with 2K video."
- **Finish every comparison.** "Cheaper than Vivint", not just "cheaper." A "from" always has a "to", and the two ends are far enough apart to mean something: "from $20 to $45 a month."
- **Don't repeat a word** close together in the same sentence or the next one, unless it's a brand name or the term that keeps the meaning clear (Part 6 warns against cycling synonyms to avoid it).

### Possessives

- **A plural ending in s takes an apostrophe only:** "the sensors' batteries."
- **A singular noun or name ending in s takes an apostrophe and s:** "the glass's thickness."
- **Brands keep their own form.** Write the possessive from the brand name as styled: "SimpliSafe's", "ADT's."

### Prices

- **Plan prices are exact, with cents:** "$29.99 a month", "Cove Plus costs $27.99 a month."
- **Comparisons and asides round:** "about $30 a month", "$16 a month more", "about $100 less."
- **In prose, "a month" or "per month."** "Per month" is a common POP term, but Hemmingway overuses it, so alternate. In tables, write "$29.99/mo".
- **Upfront equipment costs are whole dollars when the source rounds them:** "The starter kit cost me $250."
- **Lead into a price so it carries a point.** Never drop costs in as a receipt ("The SimpliSafe system cost me $530 and the Vivint system cost me just over $1,000.").
- **Ranges use "to" in prose:** "$20 to $45 a month." A hyphen is fine in a table ("$20-$45/mo").
- **Annual plans show the monthly cost too:** "$99 a year, which works out to about $8.25 a month."
- **Never "/mo", "/month", or "monthly" after a price in prose.** Those are for tables.
- **Large sums use a numeral and a word:** "$1.5 million", "a $2 billion company." Amounts under a dollar spell out "cents": "about 33 cents a day."

### Numbers

- **Spell out one through nine,** numerals from 10 up: "two systems", "nine picks", "12 sensors."
- **Always use numerals** with prices, percentages, model numbers, and anything in a table: "$5", "75%", "2K resolution."
- **Large round numbers that aren't money** follow the same rule with a word: "three million homes", "12 million customers."
- **Never start a sentence with a numeral.** Rewrite it: "About 30% of buyers...", not "30% of buyers..."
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
- **No ellipses (...)** except to show words cut from inside a quote.
- **No ampersands (&)** in place of "and", in prose or headings. Keep one only when it's part of a brand or product name.
- **Straight quotes** ("...") and straight apostrophes, not curly ones.
- **Parentheses rarely,** about one per 300 words, and only for a short aside: an abbreviation, a unit, or a model name. If the aside is close to a full sentence, make it its own sentence.
- **"vs" without a period,** lowercase in body text and headings: "ADT vs Ring."
- **Use the Oxford comma:** "cameras, sensors, and a keypad."
- **Periods and commas go inside quotation marks:** He called it "the easiest install I've done."
- **More than three commas in a sentence means split it.**

### Capitalization

- **Headings and titles use title case, with every word capitalized:** "Should You Get Cove Or ADT?", "What Cove Costs." Every word means every word, including short ones like "Or", "And", "The." This is stricter than AP on purpose.
- **Body text uses sentence case.** No capitals for emphasis.
- **No ALL CAPS for emphasis.** Use italics ("you *don't* need a contract").
- **Like elements are capitalized alike.** If one table row label or list lead-in is capitalized, they all are.

### Bold, italics, and underline

- **Bold real emphasis only:** a price, a contract length, a verdict. A brief may call for a set number of bold terms. Choose terms that deserve emphasis.
- **No bold labels at the start of list items,** with three exceptions:
  - The **Winner:** line that ends a comparison section
  - The **Get [system] if** lead-ins in a comparison conclusion
  - A short similarities or differences list where each item starts with its category ("**Contracts:** ...")
- **In how-to steps, bold the exact button or menu name** the reader taps: "Tap **Settings**, then **Arm Modes**." For a path through several menus, use ">": "**Settings** > **Arm Modes** > **Away**." Don't bold the generic word (button, menu, tab), and don't put the name in quotes.
- **Italics** for emphasis that would otherwise be all caps, and sparingly. Titles of reports, books, and other articles go in italics too.
- **Never underline for emphasis.** Readers take underlined text for a link.
- **Don't extend bold or italics to the punctuation next to the word.**

### Lists and tables

- **Use a list when the items are parallel** and the reader will scan them: steps, plans, "Get X if" situations. Otherwise use prose. A rule of thumb: three or more parallel items in a row (reasons, features, situations) usually read better as a list.
- **Use a number of items that fits the point.** Don't make every list three items.
- **Never a one- or two-item list.** Write it as a sentence. Past about six items, split the list into groups or use a table. A best-of's ranked list of picks is the exception.
- **List or table?** When each item is one thing (a step, a situation), use a list. When each item has three or more details to compare (price, contract, equipment cost), use a table.
- **Introduce every list and table with a sentence** that says what it holds. That sentence is its own paragraph.
- **Keep list items parallel.** Every item starts the same way (all verbs, or all nouns), and every item is either a full sentence with a period or a fragment without one. Never a mix. Each item starts with a capital letter. Keep the same style across all the lists in one article.
- **Items match their heading.** Under "What I Didn't Like", every item is a complaint.
- **Bulleted and numbered lists only.** No dashes or other symbols as list markers.
- **How-to steps** are numbered, start with a verb, and bold the exact button names: "1. Open the app and tap **Devices**."
- **Tables are Markdown tables.** Comparisons and best-of articles open their first section with an at-a-glance table. Keep tables to about four columns so they fit on a phone.
- **No table of contents,** no "On this page" list, and no list of the article's own headings.

---

## Part 5: Article Anatomy

Every article is one of four types, and the type decides the shape of each part below.

| Type | Example keyword | What the reader wants | Where they are |
| --- | --- | --- | --- |
| Best-of | "best diy home security systems", "adt alternatives" | A ranked shortlist and which pick fits them | Comparing options |
| Review | "cove security review" | Whether this one system is worth buying | Close to deciding |
| Comparison | "adt vs vivint" | Which of two systems to buy | Close to deciding |
| Guide | "how to cancel adt", "does simplisafe work without wifi" | A direct answer or a set of steps | Solving a problem, may not be shopping |

Alternatives articles count as best-of. Anything that isn't a ranking, a single-product review, or an "X vs Y" is a guide. The outline for each type, with what goes in each section and how long it runs, is in `.claude/skills/blog-writer/references/outlines.md`. Length comes from what each part has to do. Never pad to reach a word count.

### 5.1 Titles

An article has two titles when the article schema in `src/content.config.ts` has a `seoTitle` field. When it doesn't, the one `title` does both jobs: 60 characters at most, and the hook is optional.

**The SEO title** is what Google shows. It's usually the H1 title with the hook taken off. The two say the same thing, so a reader who clicks isn't surprised.

1. The exact main keyword comes first. Nothing goes before it.
2. 60 characters at most, spaces included. Reviews, comparisons, and best-of articles should use the space and aim for 50 to 60. A guide built on a short query can run shorter. Don't add "| SecureLiving".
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
4. A good hook is specific (a number, a price gap, a time span) and promises something useful (the decision, the savings). It never teases or withholds ("You Won't Believe..."). Clickbait breaks the reader's trust, and Google's quality guidelines rank it down.
5. Every hook is true. Use no invented number of systems, length of time, or credential.
6. Up to about 70 characters.
7. Don't reuse a template. Each title should differ in structure and hook from Ben's other titles of the same type. Take the angle from what this article actually says: its verdict, the price difference, how long Ben used the systems, or the buyer each system suits. Writing three candidates and picking the best is a good habit.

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
11. **If an article ranks but few people click,** rewrite the SEO title and meta description first. Search Console shows the click-through rate.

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

The hand-off line counts toward the total. **The exact main keyword appears in the first 100 words,** worked in naturally. The hook usually names it in its first sentence anyway.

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
  - Paragraph 2 says what changes the answer (the condition, the fee, the deadline) and what the rest of the guide settles. That's the one place a line about the article is allowed. Call it "this guide" if it needs a name.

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

1. **Length:** H2s are 3 to 6 words, or up to 8 on a best-of where the category name is long. H3s are 1 to 4 words. Every heading fits on one line on a laptop screen.
2. **A heading names what the section holds,** specifically enough to make sense on its own: "Cove Monitoring Plans", "Installing Vivint", "ADT vs Ring Cameras", "What Cove Costs." "Cove Camera Quality", not "Quality."
3. **Put the topic word first.** "Cove Monitoring Plans", not "The Plans For Monitoring With Cove."
4. **Put the brand or the "X vs Y" phrase in about half the H2s,** not every one. The exact main keyword appears in at least one H2, usually the conclusion's.
5. **Every H2 serves the title's promise.** In "Cove vs ADT", each H2 helps the reader choose between the two. A section on how alarm monitoring works in general belongs in its own article.
6. **Questions are for sections that answer one.** At most one H2 in five is a question, or one in four on a guide, where "How", "What", "Is", and "Does" headings match searches. H3s are almost never questions. The conclusion and FAQ don't count toward this. A question heading is answered in the section's first sentence.
7. **H3s name a thing:** a device ("Motion Sensor"), a plan ("Cove Plus"), a category ("Contracts"), or a step ("Step 2: Mount The Sensors").
8. **Sibling headings match.** The H3s under one H2 follow the same pattern: all devices, all plans, or all steps, in the same grammatical form.
9. **First-person and action headings fit reviews:** "My Installation Experience", "What I Didn't Like."
10. **No "Name: Description" headings** ("Cove: Best For Renters"). Write "Cove For Renters." "Step 1:" in a how-to is the only exception.
11. **No sentences posing as headings,** no headings written for effect ("The Decision, On One Screen"), no puns, no emojis, and no arrows. Pick clear over clever.
12. **No period at the end of a heading.** A question heading ends with a question mark.
13. **Don't open a section by restating its heading.**
14. **H2 and H3 only.** Never H4. A section that needs a fourth level is probably its own article.
15. **Put text between an H2 and its first H3:** at least one sentence that leads into the subsections.
16. **Don't count a section's contents in its heading** ("7 Tips For Installing Cove"). A heading like that reads like an article inside the article. Step headings are the exception.
17. **No heading for a section shorter than about three sentences.** Fold it into a neighboring section or make it a list item. A section that runs past about 400 words usually needs H3s.
18. **The first H2 is never a definition** ("What Is Professional Monitoring?"). Too many articles open that way. Define the topic in the intro, or in a later section named for how it works ("How Professional Monitoring Works"). The exception is a guide whose keyword is itself the definition question.
19. **The year goes in the title, not in subheadings.** A dated heading goes stale before the article does. A best-of's ranked-list H2 is the one exception.
20. **One idea per heading.** Never two statements joined by a comma ("What Happens To The Equipment, And What To Switch To"). Pick the one the section is about, or split the section. (Ben's Preferences, Part 7.)
21. **No links in headings.**

Typical H2 counts when no brief sets them: comparisons 6 to 9, best-of 8 or 9, reviews 10 to 12, guides about 7.

**Headings that can win a featured snippet.** When Google shows a featured snippet for the keyword or a question in the article, match the type it shows:

- **A paragraph snippet:** the question heading is followed by a paragraph of about 300 characters or fewer that answers it directly, specific first, then general. No links or images inside that paragraph. They can go right before or after it.
- **A list snippet:** the heading is followed straight away by a numbered list (steps) or a bulleted list (items).
- Keep the snippet heading close to the searched words, with nothing extra: "How To Reset A SimpliSafe Keypad", not "7 Easy Ways To Reset Your SimpliSafe Keypad."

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
3. **Close the loop.** The conclusion settles the problem the hook raised.
4. **End on a recommendation for a specific reader, or on the next step.** Never end on a send-off: "you can't go wrong either way", "it's up to you", "both are great options", "stay safe", "peace of mind", "I hope this helped." Even a tie names who should get which.
   - Pointing readers that neither pick fits to an alternative is a good last line too, with an internal link to the best-of or alternatives article ("If neither one fits, my list of the best Vivint alternatives has more options.").
5. **Nothing new.** Every fact in the conclusion already appeared in the body.
6. **Links go here:** the affiliate link for each recommended system, and the internal link to each brand's review.

By type:

- **Comparison:** the winner, then the other system's biggest strength, then "Get [A] if" and "Get [B] if" lists of three or four situations each ("You want professional installation", not a feature name).
- **Review:** worth it or not and for whom, the strongest point for and against, then who should look elsewhere and at what.
- **Best-of:** the top pick and why in one sentence, then picks two and three with their buyers. Don't re-rank the list.
- **Guide:** one paragraph with the answer, then the next step. If the next step is buying something, name the recommendation.

A question with the keyword makes a good conclusion heading: "Should You Get Cove Or ADT?", "Is Vivint Worth It?" On guides, "The Bottom Line" works too.

### 5.8 FAQ

The FAQ comes last, under "Frequently Asked Questions." Take the questions from Google's "People also ask" box and the POP brief, and choose the ones the body didn't already answer. Each answer is two to four sentences, and the first one answers the question directly, echoing its subject so the answer stands alone: "Yes, Cove requires a monitoring plan for cellular backup", not "Yes, it does." Keep the answer paragraph free of links, so it can stand alone as a snippet. Answer only what the sources support. Skip a question rather than guess.

### 5.9 Images and captions

- **Use only photos that match what the paragraph says.** Ben's own photos come first. Never use a stock photo to stand in for testing, and never use an abstract one (a swirl of light for "smart home").
- **Images are sharp and high resolution.** No blurry photos or tiny screenshots.
- **Write captions in first person** about what the photo shows from the testing ("The equipment that came in my Cove order."), not as labels.
- **Screenshots of an app or a company's site** are captioned as screenshots ("Screenshot of the Cove app's arming screen"). For how-to steps, use one screenshot per step, with arrows or labels on what to tap and personal details blurred.
- **Credit any image Ben didn't make** under it, with its source. Use company images only from the company's press or affiliate materials, never from another review site. Licensed or free images must allow commercial use.
- **Each article's featured image is unique** across the site. It's also the image shown when the article is shared.
- **Place an image after its heading,** next to the paragraph that talks about it. Never directly above a heading. The text can point to it ("In the photo below, ...").
- **Alt text says what's in the photo** in under 125 characters. Work in the keyword only where it honestly describes the photo. Alt text is for screen readers first.
- **File names describe the photo** in lowercase words joined by hyphens, with the keyword where it's true: `cove-base-station-and-keypad.jpg`, not `IMG_2041.jpg`.
- **Ben's video** is embedded once, in its own paragraph, where it fits the section it covers. Never embed another reviewer's video.

### 5.10 Links (editorial rules)

The mechanics are in the internal-linker skill. These are the rules for how links read.

- **Link to Ben's articles wherever a link helps the reader,** once per destination. Aim for at least two internal links per 500 words when related articles exist. Never link the homepage from the body.
- **Anchors are two to five words already in the sentence,** close to the target's main keyword: "my Ring review", "the best ADT alternatives." The target's URL slug is usually its main keyword. Never "click here", "this article", or a bare URL.
- **Natural lead-ins:** "as I found in my Cove review", "when I compared Cove and Vivint."
- **No links in headings, table headers, or FAQ questions.**
- **Keep internal and affiliate links in separate sentences.**
- **No links out to competitor review sites,** or to any article that covers the same comparison or review as this one. Link to a manufacturer only through its affiliate link.
- **Never use this article's own main keyword as the anchor** for a link to another page. It tells Google the other page is the answer. For the same reason, two SecureLiving articles never target the same main keyword.
- **Link the words only.** No punctuation or spaces inside the link.
- **When a fact needs proof, link the original source:** the report, not an article about it, with the organization or report name as the anchor. Link a report's landing page rather than its PDF. Never Wikipedia, other user-editable sites, or syndicated copies.
- **Strip tracking parameters** (UTM tags and the like) and redirect wrappers from non-affiliate URLs. Never edit an affiliate URL.

### 5.11 Keywords and URLs

The POP brief sets keyword counts and terms. When a brief exists, follow it. These rules cover where the keyword goes and what to do when it reads badly.

- **Where the exact main keyword goes:** the URL slug, the SEO title, the H1, the meta description, the first 100 words, and at least one H2. Spread it across the body after that, never more than once per paragraph.
- **The URL slug is the main keyword,** lowercase, words joined by hyphens, with no dates or categories: `/cove-vs-adt`, `/how-to-cancel-adt`.
- **Awkward keywords.** Many keywords aren't grammatical ("cove vs adt", "does simplisafe work without wifi", "adt alarm system battery replacement"). Keep the exact form in the slug, SEO title, H1, and meta description. In body copy and H2s, you can make it read naturally:
  - add a small word: "replacing the battery in an ADT alarm system"
  - drop or add an article: "the best DIY home security system"
  - add a hyphen without changing the words: "self-monitoring"
  - reorder it: "whether SimpliSafe works without Wi-Fi"
- **Singular or plural:** check both in Google before choosing. They can bring different results ("best home security system" vs "systems"). Follow what the results show.
- **Two main keywords** (such as "cove vs adt" and "adt vs cove"): put the one with more searches and lower difficulty in the slug, title, and meta description, and use the other in the body.

---

## Part 6: Patterns To Avoid

These are habits that make writing sound generated. The full catalog, with before-and-after examples, is in `.claude/skills/blog-writer/references/writing-rules.md` (§1 to §29). This section is the short form, with the site's exceptions already folded in.

**Cut on sight:**

- "Not X but Y", "it's not just X, it's Y", and "X rather than Y" when nobody believed X (§1)
- One-line closers that restate the paragraph: "That's the real win.", "That matters." Also rows of dramatic fragments, and rows of one-line paragraphs (§2)
- Sayings that sound deep: "the real question is", "at its core", "what really matters" (§3)
- Run-ups and bucket brigades: "Let's dive in", "Here's the thing", "Here's the deal:", "Here's what you need to know", "But here's the kicker:", "Want to know the best part?", "Honestly?", "The bottom line?". The one intro hand-off in 5.4 is allowed (§4)
- Arguing with no one: "Don't get me wrong", "To be clear", "You might think... but" (§5)
- Chatbot residue: "I hope this helps", "Great question" (§22)
- Writing about the article: "In this article", "the table below compares", "keep reading to find out" (§25). A guide's intro paragraph 2 is the one exception (5.4)
- Clickbait and teases: "You won't believe...", "The answer might surprise you"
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

**Words to avoid:** utilize, additionally, crucial, delve, enhance, robust, seamless, pivotal, landscape, showcase, testament, underscore, vibrant, game-changer, elevate, unlock, comprehensive, cutting-edge, meticulous, intricate, valuable, empower, key (as an adjective), and "peace of mind" unless Ben said it.

**Where the site bends the catalog:**

- **Headings use title case** (§20 would lowercase them).
- **Three bold labels are allowed** (§19): see "Bold, italics, and underline" in Part 4.
- **One hand-off line may end an intro** (§4): see 5.4.
- **The pitch stays** (§16): replace empty adjectives with the concrete reason to buy. Don't remove the recommendation.

---

## Part 7: Ben's Preferences

These rules come from Ben's feedback on past articles. They beat every rule in Parts 1 to 6 and Part 8, but never Part 2. Each entry is one checkable rule plus a short example. When a rule can be caught by a pattern (a phrase, a word, a punctuation habit), also add it to the closest Vale rule in `styles/SecureLiving/`.

### Do

- **Label table rows with short nouns, not phrases.** From Ben's feedback on cove-vs-vivint: "Upfront Cost", "Monthly Cost", "Monitoring Connection", not "What I Paid Upfront", "What I Pay Each Month", or "How It Reaches The Monitoring Station." When the numbers are Ben's own, say so in the sentence before the table ("The costs are what I paid for mine").

### Don't

- **Don't join two statements with a comma in a heading.** From Ben's comment on how-to-cancel-adt: "Avoid these double statements with a comma in the headers." Not "What Happens To The Equipment, And What To Switch To." Write "What Happens To The Equipment." Vale's `HeadingComma` rule catches it.

---

## Part 8: Self-Editing

Read every draft through these passes before handover. The tools catch some of each pass. The rest is the reviewer's job.

1. **Complete.** Every part of the brief and packet is covered, every `[PLACEHOLDER]` is flagged for Ben, and any photo still missing has a note saying what goes where.
2. **Mechanics.** Run Vale and the check script. Fix spelling, grammar, and formatting, including stray characters, broken components, double spaces, and curly quotes.
3. **Out loud.** Read it aloud, or have it read to you. Fix anything that doesn't sound like Ben talking, and any subject and verb that don't agree.
4. **The reader.** Ask two questions: would the searcher in `searchers-intent.md` find this useful, and would Ben read it to the end? Fix whatever makes either answer no.
5. **Facts and originality.** Check every number against its source (Part 2), and check that the verdicts agree everywhere (Part 2, rule 8). Compare the draft against the top three ranking articles for the keyword. Rewrite any sentence, table, or section order that comes close to theirs (Part 2, rule 6).
6. **Search.** Check the keyword placements in 5.11, the internal and affiliate links in 5.10, and the title and meta description lengths.
7. **Cut 10%.** Whatever length the draft ends up, cut about a tenth of it: the glue words, repeated points, and sentences that restate a heading. Drafts from AI models run long, and they almost always read better shorter.

---

## Changelog

- **Dec. 3, 2026:** Removed the "Make numbers make a point" rule and its "$16 a month more" example from Part 1.
- **Dec. 2, 2026:** Revised from *Writing for Humans and Robots*. Added AP Stylebook and Merriam-Webster as fallbacks, a purpose statement, tone dimensions, a default reader, inclusive language, statistic checking and survey details, company support as a source, quoting rules, an affiliate honesty rule, benefit-led selling, call-to-action rules, possessives, money and number additions, the ellipsis and ampersand bans, list and table tests, heading rules for parallel siblings, topic words first, and snippets, featured-snippet formats, image resolution, file names and screenshots, internal link density, Part 5.11 on keywords, URLs, and awkward keywords, and Part 8 on self-editing.
