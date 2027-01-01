---
title: 'My Nightly Test Scored My AI Coach, and Nothing Changed'
excerpt: 'Every night a test scored the AI coach in my workout app. Then I asked what we had changed because of it. Here is how I gave the test a job.'
coverImage: '/assets/blog/my-nightly-test-scored-my-ai-and-changed-nothing/cover.jpg'
date: '2027-01-02T00:00:00.000Z'
author:
  name: Greg Hermo
  picture: '/assets/blog/authors/jj.jpeg'
ogImage:
  url: '/assets/blog/my-nightly-test-scored-my-ai-and-changed-nothing/cover.jpg'
tags: ['nextset', 'ai', 'evals', 'building-in-public']
---

Every night at 12:05 AM, my Mac runs a test. It gives the AI coach in [NextSet](/posts/how-nextset-was-born) a set of made-up athletes and situations, grades the answers, and saves a score.

On New Year's Day I asked Claude a simple question: what is this for? Did we ever change anything because of it?

The answer was no. The last improvement that came out of this kind of testing went in on December 24. Since then the test had kept scoring, and **not one change had come from it**.

## A score is not a result

It's easy to feel good about a test that runs by itself. I had written about [hill climbing](/posts/hill-climbing-my-ai-coach) before: change one thing, test again, keep it only if the score goes up.

But look at what my nightly run was doing. It did the "test" part. Nobody was doing the "change one thing" part. I was standing on the hill every night, writing down how high I was. ⛰️

## Giving it a job

So now, after scoring, it tries to climb:

1. Claude reads the conversations the coach failed.
2. It makes **one small edit** to the coach's instructions, or none.
3. The edited coach takes the same test.
4. If it passes more cases, the cases that came out differently are run two more times on both versions, in case the first win was luck.
5. If it still wins, it opens a pull request with the numbers. If not, the edit is thrown away and written down, so it isn't tried again.

There are things it can't do. It never merges by itself. It can't touch the test questions or the grading, because the easiest way to get a better score is an easier test. And some cases are kept hidden from it, so I can tell if an edit really helps or only fits the questions it saw.

## It could never have worked

Before merging, I asked if anyone had reviewed it independently. No one had. So a fresh Claude, one that hadn't written it, went through the code.

**It found six problems.** The worst one: a small bug in how the script checked which files had changed. It misread the file names, decided that every edit had touched something it wasn't allowed to touch, and threw it away. So it would have run every night, made an edit, dropped it, and written down a perfectly reasonable explanation.

My fix for a test that changes nothing was going to be a job that changes nothing. 😅

Another one: it counted the lucky first win as part of its own double check.

The script *had* been tried before that. But the trial stopped one step before the broken part, so it looked fine.

## What I don't know yet

All six are fixed, and it was merged the same night. But the second half, from scoring an edit to opening the pull request, hasn't run for real yet. I have no win to show you.

My hunch is that the first useful nights won't improve the coach at all. In the trial, Claude read two failures and said both times that the *test* was wrong, not the coach. (That's how my first climb started, too.) Those now go on a list for me to check.

When it earns its first change, I'll add it here. If it never does, I'll say that too.

## Check your own

If you have something that runs on a schedule, like a test, a report or a dashboard:

- **Ask what changed because of it** in the last two weeks. If the answer is nothing, give it a job or turn it off.
- **Decide what happens on a bad result** before it comes. Who looks at it? What do they do?
- **Test the step that does the work**, not only the steps before it.
- **Be suspicious when it always gives the same answer.** "No change tonight" can mean everything is fine, or that it's broken.
