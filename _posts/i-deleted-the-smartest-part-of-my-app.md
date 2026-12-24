---
title: 'I Deleted the Smartest Part of My App'
excerpt: 'Five days into building NextSet, I removed the code that adjusted your workout for you: 3,101 lines out, and about 90 tests with them.'
coverImage: '/assets/blog/i-deleted-the-smartest-part-of-my-app/cover.jpg'
date: '2026-12-22T01:00:00.000Z'
author:
  name: Greg Hermo
  picture: '/assets/blog/authors/jj.jpeg'
ogImage:
  url: '/assets/blog/i-deleted-the-smartest-part-of-my-app/cover.jpg'
tags: ['nextset', 'ai', 'building-in-public']
---

On November 10, five days after I started building [NextSet](/posts/how-nextset-was-born), I merged a change that removed 3,101 lines of code and added 2,366. About 90 tests went with it.

The code worked. It was also the smartest part of the app.

## What the app used to do

NextSet lets an AI assistant like Claude plan your workouts, and the app plays them. My first design didn't fully trust the AI, though. Pain flags and hard rules in the app were supposed to override anything it suggested.

So the app had opinions of its own:

- **A pain button in the middle of a workout.** You picked the area and a number from 0 to 10. Depending on the number, the app would swap the exercise, skip it, or end that part of the session. At 7 or higher, it also took out later exercises.
- **A memory for pain.** A flag from the last two days could change today's workout.
- **Hard rules** that could cut sets or whole blocks.
- **Load caps**, a limit on how heavy the plan could go.

On paper, that sounds responsible. I was recovering from back pain myself, so of course the app should care about pain.

## Seven places making decisions

Then we mapped it out ("we" being me and Claude Code). The app was making coaching decisions in **seven different places**.

Each one was a fixed number standing in for judgment. A 7 is a 7, whether you have a tennis match tomorrow or a free week. The app couldn't read your calendar or your notes. The AI coach could, and it had your training history too.

Those seven places were also the most complicated code in the player and the planner.

So I had two coaches. One could see the whole picture, and the other one could overrule it.

## Keep the player dumb

I also didn't want to log pain for every exercise. Once, at the end of the session, is enough.

That settled it. The app became a "dumb player":

1. It plays the session exactly as written.
2. It logs what you did.
3. When you finish, it asks about pain once, with one slider per area.

Everything else is up to the coach, together with you. If something hurts, you can still skip a set or stop, and the coach now sees what you skipped. The old app was busy reacting to pain, while a skipped set is a pretty useful signal too.

I merged it that same afternoon. The design had started that morning.

## What it cost

This wasn't a free win.

**The coach has to know more now.** If no code is capping the weight, the coach's instructions need to say how to raise it safely, and the coach has to actually read them. That came back to test me about two weeks later ([a story for another post](/posts/my-ai-coach-stopped-reading-at-2048-characters)).

**Deleted features live on in other places.** The website was still describing things the app no longer did. I had to fix that the same day.

## What I took from it

If you're building something with AI, it's worth listing every place where your own code makes a judgment call. Then ask who has the better view for each one, the code or the AI.

Code is still great for things with one right answer: saving your sets, counting time, syncing two phones. For "should I train today with a sore back?", a threshold was the wrong tool.

I don't think the answer is always "let the AI decide". But having both decide was the worst of the two.

Five days of work is also a cheap time to find that out. 😅
