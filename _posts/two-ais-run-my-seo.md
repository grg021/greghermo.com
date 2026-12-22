---
title: 'Two AIs Run My SEO. The Best Thing They Did Was Hold Back 14 of 25 Pages'
excerpt: 'Grok researches the topics, Notion holds the queue, and Claude Code builds and ships the pages. Here is how the setup works, and what broke in the first two days.'
coverImage: '/assets/blog/two-ais-run-my-seo/cover.jpg'
date: '2026-12-23T00:00:00.000Z'
author:
  name: Greg Hermo
  picture: '/assets/blog/authors/jj.jpeg'
ogImage:
  url: '/assets/blog/two-ais-run-my-seo/cover.jpg'
tags: ['nextset', 'ai', 'building-in-public']
---

On December 20, Grok filled a Notion board with 25 page ideas for the [NextSet](/posts/how-nextset-was-born) website, each with its own brief.

The next day, it checked them against the pages I already had, and 14 of the 25 overlapped with something live.

If I had asked for 25 pages, I would have gotten 25 pages. More than half would have been competing with my own site.

## Who does what

Marketing is still the part I'm learning, so I split the work:

- **Grok** does the research. It looks at search data, picks topics, writes a brief for each page (who it's for, which exercises, which pages to link to) and checks for overlaps.
- **Notion** holds the queue. One row per page, with a status, a priority score and the brief inside.
- **Claude Code** builds. Every day at 11:38 AM it takes the rows marked Ready, writes the pages, tests them and ships them.
- **I** set the rules, and I decide on anything that removes or redirects a live page.

![Grok fills the queue in Notion, Claude Code builds from it, and search data goes back to Grok](/assets/blog/two-ais-run-my-seo/loop.png)

The two AIs never talk to each other. They only read and update the same board, and so can I.

## Why two AIs?

Mainly, I wanted to try Grok's bots, and I had usage allowance there. Not a very strategic answer, I know. 😄

But I like how it turned out. It runs smoothly in the cloud on a schedule, so I don't have to start anything. It's also a different AI, and perhaps it brings its own strengths to the table. For coding, Claude Code is still my go-to.

![The three Grok routines behind the queue: a daily handoff, a Friday review and a regular re-prioritization](/assets/blog/two-ais-run-my-seo/grok-routines.png)

## Why 14 pages were held back

When two of your pages answer the same question, they can compete with each other in Google. SEO people call it **keyword cannibalization**.

The most searched topic on the board was strength training for runners, at about 14,800 searches a month in the US. By volume, it was the obvious one to build. But here's the note Grok left on it:

> Same 2-day runners strength-program intent.

I already had a [program for runners](https://www.gonextset.com/programs/run-ready), and a [guide](https://www.gonextset.com/athletes/running) for them too.

So 12 pages went to the back of the queue and 2 were paused, each with a note like that one. For some of them, the better move is to improve the page that's already there.

## The rules Claude builds with

Before the first batch, I asked for two documents: a content guide (voice, banned phrases, sources) and an SEO spec (titles, links, sitemap).

Writing them down already found problems. 35 of my 77 page titles were too long, and every page except the homepage shared the same social card.

Some of the rules are now automated tests, so a title over 60 characters fails. Then a separate Claude agent, one that didn't write the pages, reviews them. This is what it caught:

- **A promise we can't make.** "2 Gym Days for a Faster Serve" became "2 Gym Days for Legs, Trunk, Shoulder". Less exciting, but true.
- **A missing detail.** The [padel page](https://www.gonextset.com/programs/padel-strength-workout) said an exercise raised strength by about a third. The study was on young footballers, so now the page says that.
- **A mistake in the brief itself.** Grok asked for a 7-minute band warm-up before pickleball, and Claude built it. Our own rule keeps band work for after play. It's 4 minutes now, with no bands.

![The tennis serve page after the review, live on the NextSet site](/assets/blog/two-ais-run-my-seo/serve-page.jpg)

With those checks in place, new pages can ship without waiting for me.

Have I read them all? Most of them, not all. I think they're okay. They're mostly informative pages, so what matters to me is that they're easy to read and digest, and that they stay factual, with legit sources.

## The first two days

Ten pages went live, five a day. The first batch took about 32 minutes from my first message to live.

It wasn't all smooth, though:

- **The overlap check missed one.** A page about weekly sets passed. About two hours later, my other daily Claude run, which doesn't use this queue, shipped a guide on the same topic. Claude noticed the next day and paused the queued one. The check only sees pages that are already live.
- **The board and the plan disagreed.** My SEO plan said to skip a separate padel page because so few people search for it. The row said Ready, so it got built.
- **We ran out of image credits.** On day two, Claude wrote the prompts and I made the five hero images myself. The pages went out about three hours late.
- **Google has a daily limit** on how many pages you can ask it to index. We hit it both days.

So 25 ideas became 10 pages, 14 held back, and 1 near miss.

The good ideas also run out fast. Grok added 7 more on day two. By the third morning, it told me only 2 clean ones would be left after that day's five.

## Is it working?

I don't know yet. The pages are one to two days old.

Here's the starting line, so I can't fool myself later. In the 28 days to December 19, before any of these pages existed, the whole site showed up in Google 1,140 times and got **15 clicks**. 😅

My prediction: **more than 1,000 clicks by the end of January.** That's over 60 times where I am now. I learned to [write the number down before publishing](/posts/youtube-masterclass-lessons), so there it is.

A Friday routine is supposed to close the loop: improve pages that show up but don't get clicked, and flag the ones nobody sees after 90 days. Its first run is on December 25, so it hasn't proven anything.

And there's a real risk here. Google's [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) name "scaled content abuse": lots of pages made mainly to manipulate rankings, with little value for the reader. AI or not, five pages a day can turn into that if nobody is asking whether each page deserves to exist.

## If you want to try this

You don't need the full setup. A spreadsheet and one AI can do it:

1. **List your live pages first.** Give the AI that list before you ask for ideas.
2. **Make it name the closest existing page** for every idea. You can paste this: _"For each idea, name the closest page I already have. If both answer the same question, tell me to improve the old one instead."_
3. **Write your rules down,** and turn the ones you can into tests.
4. **Let someone else review.** A fresh chat that didn't write the page works.
5. **Keep one queue.** My near miss came from having two.
6. **Save your numbers today,** before you publish anything.

If you only do one, do number 2. Making pages is the cheap part now. I'll come back at the end of January with the clicks, whether it's 1,000 or 20.
