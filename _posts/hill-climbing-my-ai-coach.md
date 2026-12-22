---
title: 'My AI Coach Went From 52% to 78%, and I Never Touched the Coach'
excerpt: 'What I learned about evals and hill climbing while testing the AI coach in NextSet, including the day most of the failures turned out to be the fault of my tests.'
coverImage: '/assets/blog/hill-climbing-my-ai-coach/test-paper-steps.jpg'
date: '2026-12-22T00:00:00.000Z'
author:
  name: Greg Hermo
  picture: '/assets/blog/authors/jj.jpeg'
ogImage:
  url: '/assets/blog/hill-climbing-my-ai-coach/test-paper-steps.jpg'
tags: ['nextset', 'ai', 'evals', 'building-in-public']
---

On Sunday, December 20, the AI coach in [NextSet](/posts/how-nextset-was-born) took a test and passed 14 out of 27 cases. That's 52%.

A few fixes later it was at 21 out of 27, or 78%. Sounds like a good day of coaching improvements, right?

I hadn't changed a single word of the coach. I had only fixed the test. 😅

## What hill climbing is

NextSet lets an assistant like Claude plan your workouts, so I need to know if its advice is any good. Reading a few chats and thinking "looks fine" only goes so far.

Two ideas help here:

- **An eval** is an automated test for an AI. You give it a fixed set of situations and grade every answer.
- **Hill climbing** is the loop on top. Change one thing, run the eval again, keep the change if the score goes up, undo it if not.

The Claude team has a good 6-minute video on this, [Hill climbing with Claude Code](https://www.youtube.com/watch?v=rjI-Xieb9v8). In their example, a support assistant climbs from 62% to 91% while its replies get worse. The grader liked long answers, so the delivery date that used to be in the first sentence ended up in the third paragraph.

A score is only a stand-in for the real thing. I got to learn that with my own numbers.

## How I test a coach

I started on December 17, with Claude Code doing much of the building. The test athlete is a made-up club tennis player with six weeks of training history. Each case changes something: a match tomorrow, a bad night's sleep, only 30 minutes to train, a sore shoulder.

The coach plans using the real NextSet tools. Then code checks what it saved (sets, weights, dates), and a second AI model grades the conversation.

The first set was 26 cases, each run 3 times. It took 12 minutes, cost about $22, and passed 73 out of 78.

## When the test is wrong

**The coach made a better call than my test.** In one case, the athlete had just won a two-and-a-half-hour singles final. The coach took one set off the pressing work the next day, all three times. My test marked that as a fail.

I looked at it and agreed with the coach. So I changed the rule, and then the test.

**Most of the failures weren't real.** Then came the 14 out of 27, on the part where the coach reviews your progress. Of the 13 misses, 10 came from the test: graders stricter than the coach's own instructions, or a situation set up badly.

If I had started climbing right away, I would have been "fixing" a coach to satisfy a broken test.

After the cleanup, about four real misses were left. In one, the athlete had earned a harder exercise and the coach didn't move them up. Now that's worth fixing.

## Where I am on the climb

On planning a single day, the coach was already passing 94%, so there wasn't much hill left. I'm climbing for something else: **the same quality with less for the AI to read.** That should make it faster and cheaper to run.

**Round one: the training log.** Two weeks of workouts went from 62,958 characters to 12,312, about 80% less. The sets are all still there. Most of the savings came from not repeating the same details on every row.

Here's my mistake, though. I merged it after the regular software tests passed, with the coaching eval still on the to-do list. Those tests tell me the data is correct. They don't tell me the coaching is still good. I did those in the wrong order.

**Round two: the instructions.** The coach's guide for reviewing progress is down from about 15,300 characters to 10,000. This time it waits. The old and new versions will take the same test on the same night, and the short one only goes in if the quality holds.

I don't have that result yet. I'll share it when I do, even if the answer is "undo".

## What I still haven't solved

- **My cases are made up.** The video recommends real questions from real users, with personal details removed. I'm not there yet.
- **Small sets are noisy.** Even with 26 cases run 3 times, the score can be off by about 11 points either way. A 3-point "win" could just be luck. (And my 52% and 78% came from one run per case, so don't read too much into the exact numbers.)

## If you want to try this

You don't need a big setup. For any prompt you use often:

1. Write 10 situations it should handle, including a few awkward ones. Set two or three aside and don't tune for them, so you can tell if a change really carries over.
2. Write checks you can answer with yes or no. "Is the date in the first sentence?" beats "Is it helpful?"
3. Run it, then **read the failures yourself** before changing the prompt. Ask who's wrong, the AI or the test.
4. Run it again with no changes, to see how much the score moves on its own.
5. Change one thing. Keep it only if the gain is bigger than that.
6. Pick one goal, and set a minimum for everything else you care about.

If you only do one, do number 3. It's the one that saved me from climbing the wrong hill. ⛰️

_Credit to the Claude team for the [video](https://www.youtube.com/watch?v=rjI-Xieb9v8) and to Lance Martin for the [longer article](https://claude.dev/blog/automating-eval-design-and-hillclimbing/) behind it. Both go deeper than I did here._
