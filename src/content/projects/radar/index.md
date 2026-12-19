---
title: On Your Radar
description: >-
  A side project for keeping the good things I read and passing the best of them
  to friends. No feed, no algorithm, no ads.
category: technical
medium: Side Project
featuredImage: ./featured.png
pubDate: 2026-11-07
featured: true
---

I read a lot of good things and then lose them. Bookmarks pile up and never get opened again, and sharing a link on social media means dropping it into a feed that buries it. So I started tinkering with something I'd actually want to use.

[Visit On Your Radar →](https://onyourradar.app)

Radar is a small app for saving what you read. It keeps a copy of the article so you can still find it later, even if the page disappears. If something is worth passing along, you can share it with a group, along with a short note about why you liked it. That's it: no likes, no comments and no feed to scroll.

It's a solo side project and still a work in progress. For now, I'm the only one using it.

![Radar's landing page, headed "Put it on your radar." It explains the app in three steps: Save a link with a note and Radar keeps the full text, Share it to a group that sees the link, your note and the name you picked, and Find what members shared this week, gathered into topics.](./landing.png)

## Little things I like about it

- Once a day it brings back something I saved a while ago, along with my note, so I remember why I kept it.
- It sorts saves into topics on its own, so I never have to tag anything.
- When I save something from a Substack, Patreon or YouTube channel, it credits the writer, not the platform.
- I can export everything whenever I want.

## Where it might go

I might turn it into a perk for [Performance Anxiety](https://beccabailey.substack.com) subscribers. I've already set up a group for it. Readers would share what they've been reading, I'd browse it by topics like "AI ethics" and "the creator economy," and I'd collect the best of it into a links post. For now it's mostly a place for me to try ideas.

## How it's built

Radar uses Astro, React, TypeScript and Supabase, and runs on Netlify. A background job fetches each link and saves a readable copy, and search finds articles by meaning as well as by keyword. It's also an excuse to try a workflow where I give tickets to several Claude Code sessions at once, each working on its own branch and pull request.

The code is open source under the AGPL.

- [On Your Radar](https://onyourradar.app)
- [Source on GitHub](https://github.com/becca-bailey/radar)
