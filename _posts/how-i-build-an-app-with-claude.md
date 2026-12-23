---
title: "How I Build an App With Claude, Almost Daily"
excerpt: "860 of 934 commits were written with Claude. The system behind it is mostly todos in my head and one question: do it now, or park it?"
coverImage: '/assets/blog/how-i-build-an-app-with-claude/cover.jpg'
date: '2026-12-24T04:00:00.000Z'
author:
  name: Greg Hermo
  picture: '/assets/blog/authors/jj.jpeg'
ogImage:
  url: '/assets/blog/how-i-build-an-app-with-claude/cover.jpg'
tags: ['nextset', 'ai', 'building-in-public', 'work']
---

Here are some numbers from [NextSet](/posts/how-nextset-was-born), from the first commit on November 5 up to December 23:

- **44 of 49 days** with at least one commit
- **934 commits**, and 860 of them (92%) written together with Claude
- **380 pull requests** merged

From the outside, that probably looks like a very organized person with a very good system.

To be honest, I'm not that organized. Up to now, my todos are mostly in my head.

## Do it or park it

This is pretty much how it goes. Something pops up. Maybe I'm using the app and a button is in the wrong place, or I think of a page we should have. I tell Claude, and there are only two choices: **do it now, or park it.**

If it's small, it gets done right there. If it isn't, it goes on a list in Notion (I try to manage it there, with mixed results).

The list is long. I won't be running out of tasks in the near future.

## What a day looks like

It's a one-man team, so there's no "my part" of the job. On top of building, I usually:

- check the usage stats
- check if the app has been approved
- check that the connections to Claude and ChatGPT are healthy
- work on the branding and SEO, which now has [its own setup](/posts/two-ais-run-my-seo)

Yes, lots of work.

## Bigger things get written down first

There's one place where I do slow down. When a feature is big enough to get wrong, we don't start with code.

1. **A spec.** What's the problem, what will it do, and what will it *not* do. There are 38 of these in the repo.
2. **A plan.** The steps, in order, small enough to check one by one.
3. **The build.** Claude writes it, with tests.
4. **A review.** A separate Claude that didn't write the code goes through it.

It sounds heavy, but it's quick. When we added a way to reorder exercises in the middle of a workout, the spec, the plan, the code and the merge all happened in one afternoon.

The review is the step I'd fight for. On the first version of the AI coach, it found eight problems. One of them was a way around my safety rules: put a strength exercise under a different label, and the rules wouldn't look at it. The session that wrote the code had missed it.

## More than one Claude at a time

I often have several sessions open, each one on its own task. They can message each other, which helps when one is waiting for another.

It also creates a new kind of problem. In December, two sessions were both about to write a guide on the same topic. One noticed and paused.

With people, you'd catch that over coffee. With AI sessions, you need one shared list that all of them check first.

## What I still do myself

Claude writes most of the code. I decide what's worth building, and I use the app in my own training. That second part matters more than I expected. Some of the best fixes came from [something annoying me in the middle of a workout](/posts/i-talked-myself-out-of-add-set).

And I've gotten decisions wrong that no amount of fast coding could save. We built [a whole safety system](/posts/i-deleted-the-smartest-part-of-my-app) in days and took it out in one.

## If you want to try working this way

You don't need my setup, and you probably shouldn't copy it. But these three have held up:

1. **Do it now or park it.** Don't carry it around in your head. (I'm still working on this one.)
2. **Write one page before anything big.** Include what you're not building.
3. **Get a second look from someone who didn't write it.** A fresh chat counts.

It's not a perfect system. But the app keeps moving, almost daily. 😄
