---
title: 'I Talked Myself Out of "Add Set," Then Built It Anyway'
excerpt: 'I asked my AI if anyone really needs to add a set in the middle of a workout. It backed my doubts. Eleven days later I shipped the button.'
coverImage: '/assets/blog/i-talked-myself-out-of-add-set/cover.jpg'
date: '2026-12-28T00:00:00.000Z'
author:
  name: Greg Hermo
  picture: '/assets/blog/authors/jj.jpeg'
ogImage:
  url: '/assets/blog/i-talked-myself-out-of-add-set/cover.jpg'
tags: ['nextset', 'ai', 'building-in-public']
---

On the night of November 20, I had just finished a feature that lets you reorder exercises in the middle of a workout in [NextSet](/posts/how-nextset-was-born). The next question was obvious: should you also be able to add an exercise, or one more set?

Hevy, a popular workout tracker, makes this easy. I asked Claude about doing the same.

## How I talked myself out of it

Claude's first answer was that "Add set" was defensible, maybe a day or two of work. "Add exercise" was bigger, one to two weeks, and probably better left to the AI coach.

Then I pushed back on my own idea. Is this even a real need if you already have a plan? Hevy is great in a gym, but NextSet is AI-first, and I had people like me in mind: training at home, for a specific goal like tennis.

Claude agreed with me. Yes, it's a real need, but mostly for gym lifters. **Don't build either one now.** If you want something extra, leave a note or tell your AI.

To be fair, it also said this was its read of the market, not data.

I should have paid more attention to that line. And looking back, my question already had the answer in it.

## Then I used my own app

On November 30, I was trying out a new build. I could add an exercise to a routine. I couldn't add one to the workout I was in the middle of.

Think of having ten minutes left and wanting to do face pulls. You know what you want, and you're holding the phone. Going to another app to ask an AI for permission is a strange way to get there.

So the "don't build" decision lasted 10 days:

- **November 30:** Add exercise. Designed and merged on the same day, about 4,400 lines across 48 files. (So much for one to two weeks.)
- **December 1:** Add set. About 540 lines.

![The set buttons in the NextSet player, at the top right](/assets/blog/i-talked-myself-out-of-add-set/player.png)

## Keeping the plan intact

There's still a fair concern here, though. If you change the workout every day, what happens to the plan?

So we gave both buttons the same limits:

- They change **today only**. Your routine stays as it was.
- Extra sets don't count toward moving up to a harder level.
- The coach can see what you added.
- There's an Undo.

You get your face pulls, and the plan doesn't quietly drift.

## And then I did it again

You'd think I learned my lesson.

When we designed Add set, we decided there would be no "remove set" button. You can already skip the rest of an exercise, so who needs it?

On December 19, I was testing on my phone and wanted to remove a set. There was no way to do it. 🤦‍♂️

The single button is now a small − and + pair, the one in the screenshot above.

## What I do differently now

**An AI agreeing with me isn't research.** I gave it my theory and it gave the theory back, better organized. It even told me it had no data.

**"Will people need this?" is hard to answer from a chat.** "Did I reach for it and it wasn't there?" is easy. Both times, using the app settled what a good argument got wrong.

One person reaching for a button isn't data either, I know. But it's a better start than zero people and a convincing paragraph.

Next time I'm about to ask an AI whether a feature is worth building, I'll try asking it for the best case *against* what I already think. And then I'll go do a workout.
