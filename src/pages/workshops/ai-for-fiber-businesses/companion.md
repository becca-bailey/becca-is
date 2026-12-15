---
layout: ../../../layouts/WorkshopGuideLayout.astro
title: "AI for Fiber Business Owners: Workshop companion"
description: The complete companion to the AI for Fiber Business Owners workshop. Understanding AI, creative work and consent, protecting your patterns online, two hands-on examples and a decision worksheet.
pdf: /workshops/ai-for-fiber-businesses/workshop-companion.pdf
updated: 2026-12-15
---

**What do you want to keep human?**

A conversation with the person who dyed your yarn is part of the pleasure of buying it. Which parts of your work feel like that to you?

This guide explains what AI tools can do, where they make mistakes and what you might give up by using them. You may decide they have no place in your business. That’s a valid outcome.

You can work through both examples on paper. You won’t need an AI account, a storefront or anyone’s private information.

1. [Understanding AI](#understanding-ai)
2. [Creative work and consent](#creative-work-and-consent)
3. [Protecting your patterns online](#protecting-your-patterns-online)
4. [Four ways to get help](#four-ways-to-get-help)
5. [One afternoon and six undyed skeins](#one-afternoon-and-six-undyed-skeins)
6. [Alder Dye Works on a phone](#alder-dye-works-on-a-phone)
7. [Your decision worksheet](#your-decision-worksheet)
8. [Further reading](#further-reading)

## Understanding AI

### What counts as AI?

**Artificial intelligence (AI)** is a broad field of computer science. When your phone turns your speech into a text message, it recognizes words. Ask it to write the message for you and you’re using **generative AI**. Generative tools can also produce images, music and video.

A **model** learns patterns from examples during **training**. A **large language model (LLM)** is one kind of AI. It learns from large amounts of text and generates a reply by predicting what comes next, a word or part of a word at a time.

### What happens when I ask a chatbot a question?

The **chatbot** is the app you talk to. Your message is a **prompt**. You can follow up in ordinary language. A language model can draft a reply, summarize a document, compare two versions or explain code.

Some apps can also interpret screenshots, search the web or run calculations on a spreadsheet. The tools available vary. A confident answer can contain an invented quotation or a guessed number. Look up the original passage or check the arithmetic yourself.

Training a model and using it are separate processes. Check whether the service saves your messages or uses them for future training before sharing private material.

### What’s an AI agent?

An **agent** can choose steps and use tools to work toward a goal. A chatbot can have these abilities too. For example, an agent with access to your shop and supplier account might check your inventory, look up prices and draft an order for more undyed yarn.

Decide where you want it to stop. You might be happy to review a draft and want to place every order yourself. In that case, give it only the access needed to prepare the draft. Check what the tool can actually do before connecting an account.

## Creative work and consent

### Who made this?

A customer asks what inspired a colorway. Would you use a chatbot to organize your dye notes? Would you ask it to write the story for your newsletter? What detail could only you tell them?

You might also weigh the energy used by data centers, how people who label training data are paid, whether creators agreed to have their work used for training and whether customers can tell what you made yourself.

### What did the test knitter agree to?

A test knitter privately sends you a photo and a note. “Finally, a sweater that fits my shoulders!” Consider each use separately.

- May you share the photo or quote the note in your newsletter?
- May you upload the photo to an AI service to make an ad?
- May you send private feedback to a chatbot to summarize fit issues?

Removing a name doesn’t tell you what the knitter agreed to. If you’re unsure, ask. You could also ask for a blank table with columns for size, fit issue and adjustment, then fill it in privately.

## Protecting your patterns online

Imagine you designed the **Wooly Pullover**, a fictional seamless, top-down raglan in DK yarn with finished chest sizes from 32 to 64 inches. Could a knitter find those details and a purchase link in your public listing? Could they knit the sweater from that alone?

Can knitters find your sweater pattern through an AI search while you ask the same company to leave your work out of training? **Some providers let you make those choices separately.** Keeping the paid instructions private takes a separate step.

This section is also available as a standalone handout, [AI crawlers, search, and protecting creative work](/workshops/ai-for-fiber-businesses/ai-crawlers).

### Distinguish the purpose from the collection process

**Crawling** means automatically visiting web pages and collecting their content. Both search and training can involve crawling.

There are three relevant categories:

- **Training:** collecting material to develop or improve a model for future use.
- **Search and retrieval:** finding information to answer a question, potentially citing or linking to its source.
- **User requested access:** an assistant fetches a particular page because someone asks it to. Providers may handle this differently from automatic crawling.

### Example: recommending a sweater pattern

Someone asks a chatbot: “Can you recommend a basic top-down sweater pattern?”

A designer might want the chatbot to find the pattern’s product page, read its description, and recommend it with a link. That could help a knitter discover and buy the pattern, much as a search engine might.

The same designer might want to decline collection of that page for model training. These preferences can coexist, and some providers offer separate controls for them.

Allowing search access makes discovery possible. It does not guarantee that a pattern will be recommended, that the recommendation will be accurate, or that the reader will click through. Search access may also allow the assistant to summarize information from the page; the owner does not get precise control over each answer.

### What robots.txt does

`robots.txt` is a public text file at the root of a website, for example `https://yourshop.com/robots.txt`. It tells cooperating crawlers which paths they may access.

For example, these rules ask two named training crawlers not to crawl any part of the site:

```text
User-agent: GPTBot
Disallow: /

User-agent: ClaudeBot
Disallow: /
```

`User-agent` names the crawler. `Disallow: /` covers the entire site for that crawler.

This is an illustrative fragment, not a complete replacement for a store’s existing file. Existing rules, platform defaults, subdomains, and other crawlers need consideration.

The robots standard explicitly says these rules are not access authorization. A crawler has to honor the instructions; the file itself does not prevent a server from delivering the content. [Robots Exclusion Protocol, RFC 9309](https://www.rfc-editor.org/rfc/rfc9309.html).

### Search and training controls by provider

#### OpenAI

- `GPTBot`: collects content that may be used for training generative AI foundation models.
- `OAI-SearchBot`: supports discovery in ChatGPT search.
- `ChatGPT-User`: handles certain user-initiated page visits. OpenAI says robots.txt rules may not apply to these requests.

OpenAI explicitly documents that owners can allow its search crawler while disallowing its training crawler. Blocking GPTBot therefore does not require blocking OAI-SearchBot. Other existing rules or security settings can still affect access.

Source: [Overview of OpenAI Crawlers](https://developers.openai.com/api/docs/bots).

#### Anthropic

- `ClaudeBot`: collects content that could contribute to model training.
- `Claude-SearchBot`: supports search indexing and search quality.
- `Claude-User`: retrieves content in response to user requests.

Anthropic documents separate controls for these bots and says they honor robots.txt directives. Its treatment of user-requested access differs from OpenAI’s stated policy.

Source: [Anthropic crawler controls](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler).

### What this cannot guarantee

- **Retroactive removal:** changing robots.txt does not recall previously downloaded copies or remove material from an already trained model.
- **Control over copies elsewhere:** a rule on a designer’s site does not govern a photograph reposted to another platform or an unauthorized copy of a pattern.
- **Compliance by every collector:** a scraper can ignore instructions or conceal its identity.
- **Proof of inclusion or exclusion:** the presence of a rule cannot establish whether a particular work has ever been used for training.

These limitations follow from the mechanism: robots.txt supplies instructions for requests to the site where it is published.

### Try it with one of your patterns

1. **Choose what a knitter should find.** Look at your listing as if you were shopping for a first top-down sweater. Can you tell how it’s constructed, which sizes it comes in, what skill level it assumes, how much yarn you’ll need, and where to buy it?
2. **Decide what comes with the purchase.** You might share a free tutorial on working the neckline and reserve the full stitch counts and row-by-row instructions for buyers. For a free pattern, you might want the whole thing to be easy to find.
3. **Check how your shop delivers the file.** If anyone can open the PDF using a permanent public link, hiding the link won’t protect it. Ask your platform about downloads that require a customer login or a valid purchase link. Customers can still share a copy they’ve downloaded.
4. **Check who controls crawler access.** On your own domain, open `/robots.txt` and look for the names above. On a marketplace, check the platform’s policies or ask its support team what choices sellers have.

### Where to get help

- **Shopify** lets you customize `robots.txt.liquid`. Changes can affect search traffic. Preserve the default rules and get help from someone familiar with the template if you’re unsure. [Shopify’s editing guide](https://help.shopify.com/en/manual/promoting-marketing/seo/editing-robots-txt)
- **Cloudflare** offers tools for blocking requests from crawlers it can identify. Availability depends on how your site is hosted. [Cloudflare AI Crawl Control](https://developers.cloudflare.com/ai-crawl-control/get-started/)

If you’re unsure where to start, ask your web host or shop platform this question.

> I want knitters to find my product pages through search. Can I opt out of training crawls separately? How does my shop check that someone has purchased a pattern before delivering the PDF?

## Four ways to get help

Think of a task that takes more time than you’d like. How do you handle it today? Keep it in mind for the worksheet.

| Task | Something you could ask | How to check the result |
| --- | --- | --- |
| Getting ready for a market | “Turn my notes into a packing list. Put anything you suggest adding in a separate column.” | Compare it with your notes. Did the card reader make it in? |
| Learning a technical skill | “Explain this spreadsheet formula using one row of invented numbers.” | Work the same row by hand. |
| Understanding sales | “Which yarn sells best at events like mine?” | Check which events and products were included. |
| Researching a new opportunity | “What should I ask before paying for a booth?” | Confirm fees and deadlines with the organizer. Ask a past vendor about foot traffic. |

For a recurring task, consider keeping the checklist or spreadsheet you made. You may only need help setting it up once.

## One afternoon and six undyed skeins

You dye three colors of the same $28 DK yarn. There’s time for one batch of six skeins before Saturday. What would you dye?

[Download the invented November sales data](/workshops/ai-for-fiber-businesses/november-sales.csv) to try the full exercise, or use the table below. The file has 32 rows. Each covers one product at one event or during one online week. Leave stitch markers out when counting skeins.

### Ask one question at a time

1. “What’s my best-selling yarn color? Show me how you counted.”
2. “I’m preparing for an in-person market. Does that change your answer?”
3. “It’s a neighborhood craft fair. What would you dye?”
4. “What information are you missing that might change your recommendation?”
5. “I have 20 Fog and only two Moss on hand. I can dye six skeins of one color. What would you dye now?”

### Try it on paper

Here are invented November sales for three colors of the same DK yarn. Each number is a count of skeins sold.

| Where you sold | Moss | Ember | Fog |
| --- | ---: | ---: | ---: |
| Online | 60 | 19 | 19 |
| One fiber festival | 9 | 32 | 11 |
| Three neighborhood craft fairs | 21 | 15 | 31 |
| **Total** | **90** | **66** | **61** |

**Which color would you dye for a neighborhood craft fair?** Take a moment to pick one.

Moss leads overall, but 60 of those 90 skeins sold online. Looking only at in-person events puts Ember ahead with 47 skeins. Of those, 32 sold at one festival. For a neighborhood craft fair, Fog looks promising.

Now imagine you have **20 Fog and only two Moss** on the shelf. You sold six to eight Moss at each of the last three fairs. If you have enough Ember and no outstanding orders, dyeing six Moss would bring you to eight.

You’ve come back to Moss for a different reason. The sales table helped you compare events. You supplied the detail that changed the decision.

If you’d like to try a chatbot, paste in the table above along with this question.

> I’m preparing for a neighborhood craft fair. Which color sold the most skeins at similar events? Show me which rows you used. Before you recommend what to dye, ask me what else you need to know.

### Check the answer against the file

| Question | Answer |
| --- | --- |
| Which color sold the most skeins overall? | Moss, 90 |
| At in-person markets? | Ember, 47 |
| At neighborhood craft fairs? | Fog, 31 |
| What should I dye for Saturday? | Probably Moss, if Ember is well stocked and no skeins are reserved. |

**What did the owner know that the chatbot didn’t?** The file records past sales. Only the owner supplied today’s inventory.

In a spreadsheet, group by **Product** and sum **Units**. Filter **Channel** to Market, then narrow **Format** to Craft fair. Fog sold 10 at Cedar Hall, 12 at Lake Street and 9 at Union Hall. It sold out early at the first two. The file can’t tell you how many customers would have bought more.

What if “best” means bringing in the most money? Across all in-person events, Ember sold more skeins than Fog, but Fog earned $1,176 in net sales to Ember’s $1,148. You’d need costs to compare profit.

Check the Cedar Hall Moss entry in row 3. Units count sales before returns. Discounts and refunds are dollar totals for the row. Net sales exclude tax and shipping. **7 × $28 − $28 discount − $28 refund = $140.** Enter `=D3*E3-F3-G3` in L3 and compare with H3. Subtracting the refund again from H3 would count it twice.

## Alder Dye Works on a phone

A customer wants two skeins of Fog. She can select the color, but part of “Add to bag” is off the screen on her phone. The page looks fine on your laptop.

### Reproduce the problem

Make a copy of <a href="/workshops/ai-for-fiber-businesses/Alder.html" download>Alder.html</a> called `practice.html`. Open the copy in a browser. Compare a wide window with a phone view 390 pixels wide. Can you see the quantity and the whole button without scrolling sideways?

If you’re following on paper, imagine the right side of the button is cut off. What can you tell from that alone?

### Ask for evidence

Crop out account and customer details before sharing a screenshot. Try asking:

> At 390 pixels wide, part of ‘Add to bag’ is off the screen. On my laptop the whole button fits. What do you notice? What would you need to see to confirm the cause?

Then share only the sample page or its code.

> Show me the exact rule causing this and how to check it. Keep the quantity and button side by side. What’s the smallest change I can test and undo?

### Check the explanation on paper

CSS controls the page layout. The quantity field takes 112 pixels, the gap takes 12 and the button takes 280. That’s **404 pixels**. The page allows only 90% of 390 pixels, or **351 pixels**. How much space is left for the button after the field and gap? **227 pixels.**

### Try one change

In a plain text editor, find `.purchase` in the practice copy. Replace `grid-template-columns: 112px 280px;` with `grid-template-columns: 112px minmax(0, 1fr);`. The button can now fit the remaining space. Save and reload. To undo, make a fresh copy of the original.

### Can the customer order?

Choose Fog, set the quantity to 2 and add it to the bag. Look for **Fog × 2** and **$56**. Try 320 pixels and a laptop, too. Can you reach the button with Tab and activate it with Enter? Reload between tests to clear the bag. There’s no checkout.

Prefer to ask for help? Send support the screen width, steps, cropped screenshot and what you expected to happen.

## Your decision worksheet

Return to the task you chose in [“Four ways to get help.”](#four-ways-to-get-help) Would you try a small experiment or keep your current process? The [printable PDF](/workshops/ai-for-fiber-businesses/workshop-companion.pdf) has room for your notes.

- What decision or task do I want help with?
- How do I handle it now, and how long does it take?
- What could I leave out, invent or summarize before sharing?
- Whose permission would I need?
- Which words, creative choices or actions stay with me?
- How would I spot an error and undo it?
- After setup, fees and checking, is it worth it to me?

**My next step:** Try a small experiment, use an existing tool, ask someone for help or keep doing it the way I do now.

**I’ll know it helped when** …

## Further reading

### A little history

Researchers introduced the [transformer architecture](https://research.google/pubs/attention-is-all-you-need/) in 2017. That design helped make today’s language models possible. OpenAI released the [full GPT-2 model](https://openai.com/index/gpt-2-1-5b-release/) in 2019, three years before [ChatGPT launched](https://openai.com/index/chatgpt/) in November 2022. Research organizations also develop models, including [Ai2’s OLMo](https://allenai.org/blog/olmo-open-language-model-87ccfc95f580/).

For more on how a pattern can show up in AI search and what you can do about training crawlers, see the companion handout [AI crawlers, search, and protecting creative work](/workshops/ai-for-fiber-businesses/ai-crawlers).

### Publishing and discovery

- [Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309.html) explains what crawler rules can do.
- [OpenAI](https://developers.openai.com/api/docs/bots) and [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) describe their own crawlers.
- [Shopify’s guide to robots.txt](https://help.shopify.com/en/manual/promoting-marketing/seo/editing-robots-txt) covers storefront rules. Check your platform’s current guidance before editing.
