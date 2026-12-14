---
layout: ../../../layouts/WorkshopGuideLayout.astro
title: "AI for Fiber Business Owners: Workshop companion"
description: The complete companion to the AI for Fiber Business Owners workshop. Understanding AI, creative work and consent, protecting your patterns online, two hands-on examples and a decision worksheet.
pdf: /workshops/ai-for-fiber-businesses/workshop-companion.pdf
updated: 2026-12-14
---

What’s one thing you wish you could do for your business if you had a little more time or technical help? Write it down. As you read, keep an eye out for the part you’d gladly hand off and the part you’d want to keep.

You can work through both examples on paper. You won’t need an AI account, a storefront or anyone’s private information.

1. [Understanding AI](#understanding-ai)
2. [Creative work and consent](#creative-work-and-consent)
3. [Protecting your patterns online](#protecting-your-patterns-online)
4. [Four ways to get help](#four-ways-to-get-help)
5. [One afternoon and six undyed skeins](#one-afternoon-and-six-undyed-skeins)
6. [A small Shopify change](#a-small-shopify-change)
7. [Your decision worksheet](#your-decision-worksheet)
8. [Further reading](#further-reading)

## Understanding AI

### What counts as AI?

**Artificial intelligence (AI)** is a field of computer science concerned with tasks like recognizing patterns, making predictions and generating language. A few different kinds of software might offer to help you keep your shop stocked.

| What you want | How it works |
| --- | --- |
| “Tell me when I’m down to five skeins.” | **Automation** follows a rule you set. A simple stock alert needs no AI. |
| “Estimate how many skeins I’ll sell on Saturday.” | **Predictive AI** uses patterns in past data to estimate an outcome. |
| “Explain last month’s sales in plain English.” | **Generative AI** produces new content. In this case it writes text. Other tools can generate images, audio or code. |

One app can do all three. If you just need the alert, you may already have everything you need.

### What happens when I ask a chatbot a question?

A **model** is a system that learns patterns from examples during a process called **training**. A **large language model**, or **LLM**, learns patterns in language. It generates a response by repeatedly predicting what small piece of text might come next.

A **chatbot** is the app you have a conversation with. Your question or instruction is often called a **prompt**. Depending on the app and the access you give it, the chatbot may also use tools to search the web, read a spreadsheet or run calculations.

A fluent answer can sound the same whether the numbers came from a calculation or a guess. Ask which records it used and check a result yourself.

### What’s an AI agent?

An **agent** can choose steps and use tools to work toward a goal. A chatbot can have these abilities too. For example, an agent with access to your shop and supplier account might check your inventory, look up prices and draft an order for more undyed yarn.

Decide where you want it to stop. You might be happy to review a draft and want to place every order yourself. In that case, give it only the access needed to prepare the draft. Check what the tool can actually do before connecting an account.

## Creative work and consent

### What am I comfortable sharing?

A test knitter sends you a photo and a private note about how the shoulders fit. You’d like to compare feedback across sizes. Uploading all the notes to a chatbot would share them with another service. Even if you remove names, is that a use your testers agreed to?

You could start by asking for a blank feedback table with columns for size, fit issue and suggested adjustment. Then fill it in yourself without uploading anyone’s messages.

The company behind an app may use another organization’s model. Before sharing unpublished patterns, customer information or business records, check who receives the material, how long they keep it and whether they can use it for training.

### Where do I want to draw the line?

You might welcome help organizing dye notes and still want to write the story of a colorway yourself. What would you want customers to know about how you made the yarn, the photos or the words you use to sell it?

Other questions matter too. Whose work went into training the model, and did they have a say? How were the people who labeled the data paid? How much energy do the data centers use? You can weigh those concerns alongside the time you spend checking and correcting an answer.

**Pick one task you’d like help with.** What would a useful result look like? What would you have to share? How would you catch a mistake? Would a spreadsheet, a template or help from another person work just as well?

## Protecting your patterns online

Now put yourself on the other side of that exchange. You’ve published a pattern. What would you like a service to do with your work?

Can knitters find your sweater pattern through an AI search while you ask the same company to leave your work out of training? **Some providers let you make those choices separately.** Keeping the paid instructions private takes a separate step.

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

| Task | Something you could ask | How to check the result |
| --- | --- | --- |
| Getting ready for a market | “Turn my notes into a packing list. Put anything you suggest adding in a separate column.” | Compare it with your notes. Did the card reader make it in? |
| Learning a technical skill | “Explain this spreadsheet formula using one row of invented numbers.” | Work the same row by hand. |
| Understanding sales | “Which yarn sells best at events like mine?” | Check which events and products were included. |
| Researching a new opportunity | “What should I ask before paying for a booth?” | Confirm fees and deadlines with the organizer. Ask a past vendor about foot traffic. |

For a recurring task, consider keeping the checklist or spreadsheet you made. You may only need help setting it up once.

## One afternoon and six undyed skeins

You dye three colors of the same $28 DK yarn. There’s time for one more batch before Saturday. What would you dye?

[Download the invented November sales data](/workshops/ai-for-fiber-businesses/november-sales.csv) to try the full exercise, or use the table below. The file has 32 rows. Each covers one product at one event or during one online week. Leave stitch markers out when counting skeins.

### Ask one question at a time

1. “What’s my best-selling yarn color? Show me how you counted.”
2. “I’m preparing for an in-person market. Does that change your answer?”
3. “It’s a neighborhood craft fair. What would you dye?”
4. “What information are you missing that might change your recommendation?”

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

In a spreadsheet, group by **Product** and sum **Units**. Filter **Channel** to Market, then narrow **Format** to Craft fair. Fog sold 10 at Cedar Hall, 12 at Lake Street and 9 at Union Hall. It sold out early at the first two. The file can’t tell you how many customers would have bought more.

What if “best” means bringing in the most money? Across all in-person events, Ember sold more skeins than Fog, but Fog earned $1,176 in net sales to Ember’s $1,148. You’d need costs to compare profit.

Check the Cedar Hall Moss entry in row 3. Units count sales before returns. Discounts and refunds are dollar totals for the row. Net sales exclude tax and shipping. **7 × $28 − $28 discount − $28 refund = $140.** Enter `=D3*E3-F3-G3` in L3 and compare with H3. Subtracting the refund again from H3 would count it twice.

## A small Shopify change

You’ve decided what to dye. Now you want visitors to notice “Find us at the Winter Wool Market on Saturday.” The words look cramped against the edges of the announcement bar.

### Start with the smallest change

Save a screenshot of the current page and work in an unpublished theme copy. Look for a spacing setting. If you find one, try it before asking for code.

> I want more space above and below my market announcement. What do you need to know about my theme and the settings I can see? Ask before suggesting code. If code is necessary, explain where it goes, what it changes and how I can undo it.

Share only the relevant settings or a cropped screenshot. Leave out credentials, customer details and order information.

### Practice reviewing a suggestion

Suppose the suggestion is to change vertical padding from 4 to 16 pixels. Padding is the space inside the bar, between the words and the edge. That adds 12 pixels above and 12 below. If the text stays on one line, how far down will the product photo move?

Expect **24 pixels** if everything else stays the same. Preview a narrow phone screen and a wide desktop. Can you read the whole announcement, reach its link with Tab and open the right page with Enter? Check the photo below it too.

Restore the original value and compare with your screenshot. If you like the change, apply it again and review before publishing. If the theme setting solved it, you’re done.

## Your decision worksheet

Return to the task you wrote down at the beginning. Fill this out for one small experiment. The [printable PDF](/workshops/ai-for-fiber-businesses/workshop-companion.pdf) has room for your notes.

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

### Publishing and discovery

- [Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309.html) explains what crawler rules can do.
- [OpenAI](https://developers.openai.com/api/docs/bots) and [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) describe their own crawlers.
- [Shopify’s guide to robots.txt](https://help.shopify.com/en/manual/promoting-marketing/seo/editing-robots-txt) covers storefront rules. Check your platform’s current guidance before editing.
