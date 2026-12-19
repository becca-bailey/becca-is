---
title: On Your Radar
description: >-
  A place to keep the good things you read and pass the best of them to a small
  group. No feed, no algorithm, no ads.
category: technical
medium: Product & Full-Stack Engineering
pubDate: 2026-11-07
featured: true
---

I read a lot, and for years I didn't have a good place to keep it. Bookmark managers turned saving into a filing job. Social platforms turned sharing into performance, and their feeds bury anything that links away. So I started building Radar, a side project I'm building on my own: a reading archive that you can also share from.

[Visit On Your Radar →](https://onyourradar.app)

Everything you save goes to your own archive first. Radar keeps the full text, makes it searchable, and keeps it private unless you choose to share it. You can also send a save to a small group with a short note about why you liked it. It's still in progress, and I'm getting it ready for its first beta readers.

## Who it's for

**Readers.** Pocket and Omnivore have both shut down, and a lot of people lost their read-later app. Radar doesn't ask you to tag or file anything. It sorts saves into topics on its own and brings back one old save a day, with your note so you remember why you kept it. There's a clean reader view of the saved text, and you can install it as an app and read offline.

**Newsletter writers.** Many newsletters have a links post, and the links get collected in browser tabs and notes all week. A writer can start a group and put its invite link in their welcome email. Readers send in what they're reading, and the writer exports the week's links, sorted by how many people saved each one, to paste into the post. Radar works with any newsletter platform and doesn't sync with any of them.

## What it won't do

A lot of the product work was deciding what to leave out. Radar has no infinite scroll, comments, reactions, follows or profiles. A recommendation is a link and a short note, and that's the end of it. Export to Markdown, CSV and JSON is always available, including the saved text. There are no ads, and nothing you save is used to train models.

The point is to help people find good writers and creators, not just the people sharing them. When a save comes from Substack, Patreon or YouTube, Radar credits the writer or channel, not the platform, and links you to their own site.

## How I built it

Radar is built with Astro, React and TypeScript, with Tailwind and shadcn/ui, and runs on Netlify. Supabase provides Postgres, auth and pgvector. Row Level Security enforces the privacy rules in the database: your archive sees everything, a group sees only the link and note, and nothing moves from one to the other unless you share it.

A scheduled job fetches each new link, finds the canonical URL, removes tracking parameters and keeps a readable copy of the text. Fetching any URL someone pastes is a security risk, so the fetcher blocks private and localhost addresses and checks every redirect. Search combines keyword and semantic matching using embeddings. Topics come from comparing each article with a fixed list of categories, with an occasional LLM call when nothing fits well. The privacy page says exactly which provider is used and what is sent.

You can save from a phone's share sheet, an iOS Shortcut, a bookmarklet or by pasting a link. I tested a lot of the details on real phones, like iOS menus that wouldn't open on tap, Apple News shares that needed to point to the publisher's article, and showing dates in each person's own time zone.

I run the project with a ticket-to-release workflow. Each Linear issue gets its own branch and pull request, checks run before every merge, and merging deploys to production. As a solo developer, that's what lets me run several Claude Code sessions in parallel without them stepping on each other.

## Open source

Radar is open source under the AGPL. People who lost their saves when a read-later app shut down have good reason to want an exit. You can read the code, export everything and host your own copy.

- [On Your Radar](https://onyourradar.app)
- [Source on GitHub](https://github.com/becca-bailey/radar)

**Tools:** Astro, React, TypeScript, Tailwind, Supabase (Postgres, pgvector, Auth), Netlify, OpenAI embeddings, Storybook, and Vitest.
