---
title: "I Train at Home, So My Workout App Forgot About Busy Gyms"
excerpt: "My workout app had no answer for something that happens in every busy gym: someone else is on the bench."
coverImage: '/assets/blog/i-train-at-home-so-i-forgot-about-the-gym/cover.jpg'
date: '2026-12-24T02:00:00.000Z'
author:
  name: Greg Hermo
  picture: '/assets/blog/authors/jj.jpeg'
ogImage:
  url: '/assets/blog/i-train-at-home-so-i-forgot-about-the-gym/cover.jpg'
tags: ['nextset', 'fitness', 'building-in-public']
---

I work out mostly at home. Nobody is ever on my bench.

So when I built [NextSet](/posts/how-nextset-was-born), I never thought about what happens when somebody is.

One of our testers trains in a busy gym. You finish an exercise, you tap Next, and the app says bench press. You look up, and someone's already there, with three sets to go.

What does the app let you do? In November, not much:

- Wait.
- Skip the bench, if you could find the button. It was hidden behind a "more" menu.
- End the workout.

You couldn't do the rows first and come back. You couldn't even see what else was left without leaving the screen.

If you train in a gym, this is probably obvious to you. I had been using the app for two weeks and it never came up once.

## I had also made a rule against it

It wasn't only that I didn't notice. Ten days earlier, I had decided that the app should be [a "dumb player"](/posts/i-deleted-the-smartest-part-of-my-app). The coach writes the workout, and the app plays it exactly as written.

I still like that rule. But "exactly as written" assumes that the room cooperates.

The coach can plan around your match on Saturday. It has no idea who's on the bench right now. You do, because you're standing there.

So I made an exception, and kept it small. **You can change the order, and you can skip.** The sets, the reps and the weights stay as the coach wrote them.

## The "Up next" list

We borrowed the idea from Spotify's queue, since most people already know how that works:

- Tap **Up next** to see everything that's left.
- Drag an exercise up or down. Whatever is on top is what you do now.
- Swipe to skip. Skipped exercises go to their own list, so you can bring them back.
- Made a mistake? There's an Undo.

If you already did one set before moving on, that set stays saved. And the coach can see the order you really did things in, and it's told that a new order isn't a change of plan.

The design was written down at 1:15 PM on November 20, and the code was merged by 5:24 PM. The dragging took some work to feel smooth, but the sneaky part was Undo. The last four fixes that afternoon were all about it.

## What I took from it

I use my own app for my own training, and I still think that's a great way to find problems. It's how I found out I needed ["Add set"](/posts/i-talked-myself-out-of-add-set).

But it only finds **my** problems. At home there's no line for anything. I could have used the app for a year and never found this one.

So if you're building something, try this:

1. Write down how you use it. Where are you? Who else is there? What do you never have to wait for?
2. Find one person whose answers are different.
3. Don't ask them if they like it. Ask them **what they did when it got in the way.**

What else am I not seeing? I honestly don't know, and that's the point. If you train in a gym, I'd love to hear what your app gets wrong. 💪
