# Outline Guide

How to build the outline for each article type: which sections it has, in what order, what goes in each one, and how long each runs. Read the part for the type you're writing before step 5 of the skill.

The best-of, review, and comparison outlines are adapted from a study of 87 Security.org articles of those types (`security-org-outline-writing-guide.md` and `security-org-article-outlines.md` in Ben's model-data-prep project). They're rewritten for SecureLiving: Ben writes as "I", headings are H2 and H3 only, tips replace Security.org's callout labels, and every section is built from what Ben actually did. The guide outline comes from the earlier blueprint, which studied 106 guide pages on Security.org and SafeHome.org.

`docs/style-guide.md` still decides how each part reads. This file only decides what's in the article and where.

## How to use it

1. **Pick the sections.** Start from the type's outline below. Drop any section the sources can't support. Never invent a test, a support call, or a measurement to fill one. Add a section when the transcript spends real time on something the outline doesn't have.
2. **Order them for this pair or product.** Follow the outline's order unless the transcript makes one category clearly the deciding one. Then move that category up.
3. **Size each section.** Every section below has a base length, the median from the study. Add up the base lengths of the sections you kept, then scale each one so the total matches the POP brief's word count. With no brief, use the base lengths as they are.
4. **Write each outline line** as the heading, then what goes in it, then its target words. Hemmingway gets these lines, so make each one specific to this article: name the test details, prices, and stories from the transcript that belong there.

```
## Installation And Setup (about 260 words): Cove is DIY and Vivint is professionally
installed. The 30 minutes the sensors took, the camera that wouldn't connect, the three
to four hours the Vivint technician spent, the doorbell wiring. Winner line.
```

## Rules for every section

1. **Something that happened in testing.** Every section carries at least one: a time, a placement decision, a price Ben paid, something that went wrong, or a result he measured. If the sources have nothing for a section, say so in the outline line so the gap gets flagged.
2. **A rival for scale.** Compare to another system inside the section where it helps the reader decide: a price, a feature, or a mention of Ben's review or comparison.
3. **End on a verdict.** What it means for the buyer, which plan to pick, who it suits, or, in a comparison, a **Winner:** line.
4. **Tips instead of callouts.** Two to four tips per article in total, each placed in the section it belongs to. A tip is a way to save money, a setup mistake to avoid, or something Ben learned the hard way.
5. **Tables for three or more prices or plans.**
6. **Lead with the main point** or the biggest difference, not background.

---

## Comparison

**The outline:**

| # | Section | Heading | Base words | What goes in |
| --- | --- | --- | --- | --- |
| 1 | Intro | None | 120 | Style guide 5.4: the hook, proof and the winner, the other system's due, the hand-off |
| 2 | Company cards | None | 0 | `<CompanyCard>` for both |
| 3 | At a glance | H2, "[A] And [B] At A Glance" | 300 | A table with one short noun row per category in section order, then what the two have in common and where they differ |
| 4 | Equipment | H2, H3s optional | 275 | What came with each, the price gap on comparable devices, then build or feature quality from testing. A device table works well here. |
| 5 | Installation | H2 | 255 | The biggest difference first. Each side's method, time, what was hard, and the cost. |
| 6 | Monitoring | H2, H3 per brand optional | 350 | Usually the longest category. How each reaches the monitoring station, required or not, the plans, which plan is worth it. |
| 7 | Cameras | H2, H3s for standout features | 275 | When both sell cameras. What both do, then the differences that matter in daily use. |
| 8 | Smart home | H2 | 200 | Which devices connect and how, an automation Ben set up or could set up, voice assistants |
| 9 | App | H2 | 225 | What each did well in daily use, one difference that matters |
| 10 | Customer support | H2 | 210 | Only when the sources cover a real call or chat. The channels, what happened, a winner. |
| 11 | Cost and contract | H2, H3s for upfront, monthly, contracts | 330 | About a dozen prices. A plan table, what Ben pays, the gap between the two, contract and financing terms, trials and warranties. |
| 12 | Conclusion | H2, a question with the keyword | 150 | Style guide 5.7: the winner, the other system's biggest strength, "Get [A] if" and "Get [B] if" lists, `<ProsCons>` and `<PromoLine>` for each |
| 13 | FAQ | H2, "Frequently Asked Questions" | 200 | Five questions, about 40 words each. Lead with "Which is better, [A] or [B]?" Then cost, contracts, installation, and compatibility. |

**Section by section:**

- **At a glance.** The table's rows are short noun labels ("Upfront Cost", "Monitoring Connection"). The common-ground list and the differences list have three to six items each. Each item starts with its category in bold, the one place the style guide allows bold labels. A difference states both sides in one sentence, with a number where possible.
- **Every category section** has three parts: each brand's side, a sentence comparing them, and a **Winner:** line with one sentence on why. A draw is a fine answer when it's honest. "It depends on your preference" isn't a winner. Say which reader each side suits instead.
- **Compare in the same paragraph** where you can. "Cove took me about two hours and Vivint's technician was there for four" does more than a paragraph on each.
- **Fold cost into equipment and monitoring** when price isn't a big difference between the two. Give it its own section when it is.
- **The section winners add up** to the overall verdict. If most sections go one way and the verdict goes the other, the conclusion says why.

**Links.** Ben's review of each brand, once each, usually in the intro or the conclusion. Other comparisons that include either brand.

---

## Review

A review follows the order a buyer goes through, from ordering to living with it.

**The outline:**

| # | Section | Heading | Base words | What goes in |
| --- | --- | --- | --- | --- |
| 1 | Intro | None | 120 | Style guide 5.4: the brand's position, what Ben did and the verdict, one honest caveat, the hand-off |
| 2 | Short answer | None | 0 | `<CompanyCard>`, then `<ProsCons>` |
| 3 | At a glance | H2 | 80 | A table: monthly price, upfront cost, installation, contract, connection, cameras, smart home |
| 4 | How it compares | H2, optional | 75 | The brand's weak spot, stated honestly, and the two or three rivals that beat it there, each with a mention of Ben's comparison |
| 5 | Ordering | H2 | 120 | What Ben bought, what it cost, how ordering went |
| 6 | Installation | H2 | 235 | The installation type, what happened in order, where Ben put things and whether that worked, the total time, the cost, and a tip |
| 7 | Equipment | H2, one H3 per device | 140 per device | Hub or panel first, then sensors, then cameras and doorbell, then safety sensors. Each device: what it does, where Ben put it and why, a test or measurement, and a limit or comparison. |
| 8 | Living with it | H2, optional | 165 | One continuous story: a day with it, an outage, a false alarm, what annoyed Ben |
| 9 | App | H2 | 165 | What Ben uses it for daily, one feature tested beyond the basics, and an honest rating of it |
| 10 | Smart home | H2 | 220 | Which assistants and devices connect, the exact voice commands or automations Ben used, what didn't work |
| 11 | Monitoring and pricing | H2, H3s for equipment and monitoring costs | 260 | About seven prices. Required or optional, the plan table, the plan Ben recommends, what he pays, what it costs to leave. |
| 12 | Customer support | H2, optional | 140 | Only when the sources cover it. The channels, what happened when Ben used them, the fastest way to get help. |
| 13 | Conclusion | H2, a question with the keyword | 160 | Style guide 5.7: worth it or not and for whom, the strongest point for and against, who should look elsewhere and at what. `<CompanyRating>` and `<PromoLine>`. |
| 14 | FAQ | H2 | 150 | Four questions, about 38 words each: cost, contract, self-monitoring, compatibility |

**Section by section:**

- **Equipment H3s** are named plainly by device: "Base Station", "Door And Window Sensors", "Glass Break Sensor." A good tip here is an install fact that turned out wrong, or a device you can skip.
- **The whole review is first-hand.** Every section says what Ben saw, not what the brand's website says. Keep every complaint the transcript has, because it makes the praise believable.

---

## Best-of

Includes alternatives articles ("ADT alternatives").

Size it to how many systems Ben has actually tested. Each pick is about 650 words, plus about 1,000 for everything else.

**The outline:**

| # | Section | Heading | Base words | What goes in |
| --- | --- | --- | --- | --- |
| 1 | Intro | None | 120 | Style guide 5.4: the reader's problem, how many systems Ben tested, the top pick and the runners-up, the hand-off |
| 2 | Company cards | None | 0 | `<CompanyCard>` with `rank` for the top picks |
| 3 | The ranked list and table | H2 | 150 | A short ranked list of every pick with its "best for" label, then a table with one column per pick: price, contract, installation, and the rows this keyword cares about |
| 4 | What to look for | H2, alternatives articles only | 120 | What a good alternative has to match |
| 5 | How I tested | H2 | 150 | What Ben bought, where he installed it, and what he judged the systems on. Only what the sources say he did. |
| 6 | One section per pick | H2 "[Brand] For [Use Case]", then H3s | 650 each | See below |
| 7 | Who didn't make the list | H2 | 100 | When the transcript covers it. Readers look for the brand they expected to see. |
| 8 | How to choose | H2, one to three | 150 to 300 each | The questions that sort a reader into a pick, tied back to a pick by name. A cost breakdown, pros and cons, or the question the keyword raises. |
| 9 | Conclusion | H2 | 110 | Style guide 5.7: the top two or three picks, one buyer type each |
| 10 | FAQ | H2 | 210 | Five questions, about 42 words each, the head term in at least two |

**Each pick section, in the same order for every pick:**

1. **Overview** (no heading, about 170 words): why it ranks where it does, usually against the pick it beat or lost to; what it's best for, tied to the keyword; and one test detail or story.
2. **`<ProsCons>`:** three to five each, concrete and checkable. At least one con matters to this article's reader.
3. **Three or four H3s,** the same set for every pick, in the same order:
   - **Monitoring** (about 125 words): the plans, the one Ben recommends and why, one feature by what it did in testing, the contract in one sentence.
   - **Equipment** (about 140 words): the lineup and who it suits, a placement or build detail, one standout device against a rival's.
   - **Pricing** (about 150 words, about five prices): equipment, monitoring, the catch, a rival's price for scale.
   - **Installation** (about 155 words): DIY or pro, the time, placement, a tip.
   - **The keyword's own angle**, when the article has one: "Using [Brand] With Alexa", "[Brand] Contract And Canceling."
   - **Living with it** (about 220 words): one continuous story from Ben's time with it.
4. **`<PromoLine>`** at the end of the pick.

**The pick label** in the heading names a reader's need, not a superlative: "For Renters", "For Tight Budgets", "For Smart Homes." No two picks share a label, and the label in the heading matches the one in the ranked list and the table.

**Voice.** The pick sections are where first-hand detail matters most. Each one needs something that happened with that system in Ben's home. Don't give every pick the same three sentences in a different order.

**Links.** The densest type. Link Ben's review of every pick, and his comparison of any two picks when he has one.

---

## Guide

How-to guides ("how to cancel adt") and question guides ("does simplisafe work without wifi").

**Without a brief:** about 2,250 words is the median, but many of Ben's guides answer a narrow question and should be shorter. About 7 H2s, 3 or 4 H3s, one table when there are fees or options to compare, 4 or 5 FAQ questions.

**The outline:**

1. **Intro.** The answer comes first. See the guide rules in style guide 5.4.
2. **The direct answer or the steps.** The first H2 delivers what the title promised. For a how-to, numbered steps ("Step 1: Call ADT"). For a question, the answer and the conditions that change it. Don't put background ahead of it.
3. **What it costs or what to watch for.** Fees, deadlines, and the mistakes that cost money. A table when there are several cases.
4. **The cases that differ.** "If You're Still Under Contract", "If You Bought A House With The System Installed." Readers scan for their own situation, so each case gets its own heading.
5. **What Ben would do, or what happened when he did it,** when the sources have it. One first-hand example makes a guide credible: "When I canceled, the agent offered me two months free to stay."
6. **What to do next.** Where the reader goes from here, usually an alternative or a related guide, with the internal link. When the next step is buying something, name the recommendation here and add `<PromoLine>`.
7. **Conclusion.** One paragraph: the answer again and the one next step.
8. **FAQ.**

**Headings.** Guides are where question headings belong, and most guide H2s start with "How" or "What". Write them the way the reader would ask.

**Components.** `<Admonition>` for deadlines and fees the reader could miss. No `<CompanyCard>` at the top unless the guide recommends a system.

**Voice.** Plain and quick. The reader has a task. Give exact numbers, phone options, and time limits when the sources have them, and say when Ben doesn't know something instead of guessing.

---

## Checklist for every outline

- [ ] Every section has a test detail from the sources named in its line, or a note that the sources have none
- [ ] Each line has a target word count, and the targets add up to the brief's word count
- [ ] Each worry in `searchers-intent.md` has a section, a recommendation, or a comparison that answers it
- [ ] Comparisons: every category section ends on a **Winner:** line
- [ ] Best-ofs: every pick has the same H3 set, in the same order
- [ ] Every heading follows style guide 5.5
- [ ] No section is there only because a competitor has it
