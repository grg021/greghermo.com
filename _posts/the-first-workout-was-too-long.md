---
title: "Most Testers Never Finished a Workout in My App"
excerpt: "24 testers started a workout in my app. 8 got to the end of one. Here is what I think happened, and what I can't prove yet."
coverImage: '/assets/blog/the-first-workout-was-too-long/cover.jpg'
date: '2026-12-24T03:00:00.000Z'
author:
  name: Greg Hermo
  picture: '/assets/blog/authors/jj.jpeg'
ogImage:
  url: '/assets/blog/the-first-workout-was-too-long/cover.jpg'
tags: ['nextset', 'product', 'building-in-public']
---

From November 11 to December 22, 24 testers started a workout in [NextSet](/posts/how-nextset-was-born).

**Eight of them got to the end of one.**

I'm one of the eight, so make that seven. 😅

I wasn't shocked. Most testers are just trying the app out, and I expected that. The ones who gave feedback have been really helpful. But two out of three people not finishing even once is still worth a look.

## First, I had the number wrong

In [an earlier post](/posts/theres-an-app-for-everything-already) I said 10 testers had finished a workout. That's what my dashboard says, too.

But the app also counts a workout as "finished" when you end it early and save it. Two of the 10 had only done that. One stopped at 4%, the other at 56%.

So it's 8. If you have a chart called "finished", check what your code really sends. It's my own app and it still fooled me.

(It's also a small group, and I can't rule out that one person shows up twice, for example before and after signing in. Please read these as rough numbers.)

## What we were asking for

Put yourself in their place. You just installed an app. You're probably on the couch. You tap Start to see what it does.

Here's what the first day looks like in some of our ready-made programs, by the app's own estimate:

| Program | Time | Moves |
|---|---|---|
| Strong Back | 42 min | 11 |
| Court Ready (tennis, pickleball, padel) | 52 min | 17 |
| Beginner 5×5 | 50 min | 3 |
| Arnold Split | 76 min | 10 |

(Not everyone started from one of these. I don't have a clean count of who got which.)

These are fine workouts for someone who has decided to train. For someone who's just looking around, 17 exercises is a lot to ask.

We also never asked what sport you play, how much time you have, or what equipment is at home.

## The ones who finished

There's one more pattern. I split the 24 by where their very first workout came from:

- **From a program in the app:** 19 people, and 4 of them finished a workout at some point.
- **Written by their AI:** 5 people, and 4 finished.

It's tempting to say "see, the AI coach works!" But I can't, not from five people. Somebody who takes the time to connect their AI is already more serious than somebody who's browsing. I'm in this count too.

My hunch is that both things are true. A workout made for your day is easier to finish, and the people who ask for one were more likely to finish anyway.

## What I can't prove

I think the first workouts were too long. That's my best guess, not a finding.

The app didn't ask people why they stopped. Maybe it was the length. Maybe they didn't have a band, or didn't understand an exercise, or only wanted to see the timer. I also haven't changed the length yet, so I have no "after" number to show you.

When I do, I'll share it here, even if it doesn't move.

## If you're building an app

1. **Try your own first run with the clock on.** Sit on the couch, start from zero, and count the minutes until something good happens.
2. **Make the first try easy to finish.** The full version can come on day two.
3. **Ask people why they stopped,** right when they stop. One tap is enough. I should've had this from the start.
4. **Check what "done" means** in your numbers.

It works for training too. If you're getting back into it, make the first workout so short that finishing is almost a given. Then come back for the next set.
