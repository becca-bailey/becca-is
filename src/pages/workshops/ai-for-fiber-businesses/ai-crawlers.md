---
layout: ../../../layouts/WorkshopGuideLayout.astro
title: AI crawlers, search, and protecting creative work
description: How fiber designers can let AI search find their patterns while asking companies to leave their work out of training, what robots.txt can and can’t do, and where to get help.
pdf: /workshops/ai-for-fiber-businesses/ai-crawlers-and-creative-work.pdf
updated: 2026-12-14
---

Can knitters find your sweater pattern through an AI search while you ask the same company to leave your work out of training? **Some providers let you make those choices separately.** Keeping the paid instructions private takes a separate step.

Crawler names and provider policies change. The details below were checked on the date shown above.

## Distinguish the purpose from the collection process

**Crawling** means automatically visiting web pages and collecting their content. Both search and training can involve crawling.

There are three relevant categories:

- **Training:** collecting material to develop or improve a model for future use.
- **Search and retrieval:** finding information to answer a question, potentially citing or linking to its source.
- **User requested access:** an assistant fetches a particular page because someone asks it to. Providers may handle this differently from automatic crawling.

## Example: recommending a sweater pattern

Someone asks a chatbot: “Can you recommend a basic top-down sweater pattern?”

A designer might want the chatbot to find the pattern’s product page, read its description, and recommend it with a link. That could help a knitter discover and buy the pattern, much as a search engine might.

The same designer might want to decline collection of that page for model training. These preferences can coexist, and some providers offer separate controls for them.

Allowing search access makes discovery possible. It does not guarantee that a pattern will be recommended, that the recommendation will be accurate, or that the reader will click through. Search access may also allow the assistant to summarize information from the page; the owner does not get precise control over each answer.

## What robots.txt does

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

## Search and training controls by provider

### OpenAI

- `GPTBot`: collects content that may be used for training generative AI foundation models.
- `OAI-SearchBot`: supports discovery in ChatGPT search.
- `ChatGPT-User`: handles certain user-initiated page visits. OpenAI says robots.txt rules may not apply to these requests.

OpenAI explicitly documents that owners can allow its search crawler while disallowing its training crawler. Blocking GPTBot therefore does not require blocking OAI-SearchBot. Other existing rules or security settings can still affect access.

Source: [Overview of OpenAI Crawlers](https://developers.openai.com/api/docs/bots).

### Anthropic

- `ClaudeBot`: collects content that could contribute to model training.
- `Claude-SearchBot`: supports search indexing and search quality.
- `Claude-User`: retrieves content in response to user requests.

Anthropic documents separate controls for these bots and says they honor robots.txt directives. Its treatment of user-requested access differs from OpenAI’s stated policy.

Source: [Anthropic crawler controls](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler).

## What this cannot guarantee

- **Retroactive removal:** changing robots.txt does not recall previously downloaded copies or remove material from an already trained model.
- **Control over copies elsewhere:** a rule on a designer’s site does not govern a photograph reposted to another platform or an unauthorized copy of a pattern.
- **Compliance by every collector:** a scraper can ignore instructions or conceal its identity.
- **Proof of inclusion or exclusion:** the presence of a rule cannot establish whether a particular work has ever been used for training.

These limitations follow from the mechanism: robots.txt supplies instructions for requests to the site where it is published.

## Try it with one of your patterns

1. **Choose what a knitter should find.** Look at your listing as if you were shopping for a first top-down sweater. Can you tell how it’s constructed, which sizes it comes in, what skill level it assumes, how much yarn you’ll need, and where to buy it?
2. **Decide what comes with the purchase.** You might share a free tutorial on working the neckline and reserve the full stitch counts and row-by-row instructions for buyers. For a free pattern, you might want the whole thing to be easy to find.
3. **Check how your shop delivers the file.** If anyone can open the PDF using a permanent public link, hiding the link won’t protect it. Ask your platform about downloads that require a customer login or a valid purchase link. Customers can still share a copy they’ve downloaded.
4. **Check who controls crawler access.** On your own domain, open `/robots.txt` and look for the names above. On a marketplace, check the platform’s policies or ask its support team what choices sellers have.

## Where to get help

- **Shopify** lets you customize `robots.txt.liquid`. Changes can affect search traffic. Preserve the default rules and get help from someone familiar with the template if you’re unsure. [Shopify’s editing guide](https://help.shopify.com/en/manual/promoting-marketing/seo/editing-robots-txt)
- **Cloudflare** offers tools for blocking requests from crawlers it can identify. Availability depends on how your site is hosted. [Cloudflare AI Crawl Control](https://developers.cloudflare.com/ai-crawl-control/get-started/)

If you’re unsure where to start, ask your web host or shop platform this question.

> I want knitters to find my product pages through search. Can I opt out of training crawls separately? How does my shop check that someone has purchased a pattern before delivering the PDF?
