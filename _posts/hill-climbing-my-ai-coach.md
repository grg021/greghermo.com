---
title: 'I Tried Claude Hill Climbing on My AI Coach'
excerpt: 'What I learned about evals and hill climbing while testing the AI coach in NextSet, including the day most of the failures turned out to be the fault of my tests.'
coverImage: '/assets/blog/hill-climbing-my-ai-coach/test-paper-steps.jpg'
date: '2026-12-22T00:00:00.000Z'
updated: '2026-12-23T12:10:00.000Z'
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

**Round two: the instructions.** I also had a shorter version of the coach's guide for reviewing progress, about 10,000 characters instead of 15,300. This time it had to pass the coaching test before going in.

## Update: I ran the climb

_Added on the night of December 22, the same day I published this._

When I first posted this, round two was still waiting for its result. I have it now, plus three more rounds.

I changed the test before climbing. It's now 29 cases, some of them stricter, each run twice, so 58 in total. (That's why you can't compare these with the 78% above.) I also **set 10 cases aside**. Claude reads the failures from the other 19 to decide what to try next. The 10 are scored every round, but nobody opens them.

Here are the passes for each version: all 58 runs, the 20 from the set-aside cases, and the 12 from check-ins (the coach's quick reply after a workout).

| Version | All 58 | Aside 20 | Check-in 12 |
|---|---|---|---|
| Before | 37 | 15 | 5 |
| 1. Shorter guide | 32 | 12 | 6 |
| 2. Shorter check-in replies | 34 | 11 | 8 |
| 3. Offer the next level as a test | 39 | 13 | 9 |
| 4. Move up on the athlete's yes | 42 | 15 | 9 |

- **The shorter guide is out.** The score went down, and I couldn't show that quality held. So the answer really was "undo".
- **A drop can be luck too.** Version 2 scored lower overall, but its check-ins got better. I ran the five cases that had dropped again, on both versions. The new one passed 12 of 15 and the old one 8 of 15.
- **A better total isn't enough.** Version 3 went up to 39, but the case it was meant to fix still failed 5 out of 5 times. I didn't keep it.
- **Version 4 has the best score, and I still can't call it a win.** 37 to 42 is within the noise, and the set-aside cases are right where they started, at 15 out of 20.

What I do have is a coach that keeps its check-ins short more often, and one that sometimes moves an athlete up a level when they've earned it (2 out of 5 tries, where version 3 got 0). It isn't in the app yet. A few late fixes still need their own test run, and I know what happens when I skip that part. 😅

## Update: a clear win, and a silent athlete

_Added on December 23._

The next day I tested a different change: new rules for training around matches. Go lighter on legs the day before a hard singles match, for example, but keep the leg work if it's only a social doubles hit.

I ran the old and new versions side by side, 3 times per case. On the 10 match-day cases, the old one passed 12 of 30. The new one passed 28 of 30. That's far outside the noise.

It's not magic, though. I wrote those cases to check the new rules, so the old version was always going to struggle. The score says the coach follows my rules. It doesn't say my rules are right.

The week-planning cases are my "don't break anything else" check. They went from 18 to 17 out of 19, so about the same.

Two more lessons came out of it:

- **The coach can't count days.** In the first round, it sometimes treated Wednesday as two days before a Saturday match (2 of 9 tries). I rewrote the rule to go by the date, and it passed 10 out of 10.
- **The test was wrong again.** My athlete is also played by an AI, and in 17 of 49 runs on each side, it never replied. The coach asked a good question, got silence, and was graded on half a conversation. All 4 failures left in the new version were runs like that. Now an empty reply gets one retry, and if it's still empty, the run is thrown out and done again.

So before I blame the coach, I now check that the athlete showed up. 😅

These rules started going live in NextSet the same evening. The check-in changes from the climb above are still waiting for their test.

## What I still haven't solved

- **My cases are made up.** The video recommends real questions from real users, with personal details removed. I'm not there yet.
- **Small sets are noisy.** Even with 26 cases run 3 times, the score can be off by about 11 points either way. A 3-point "win" could just be luck. (And my 52% and 78% came from one run per case, so don't read too much into the exact numbers.)

## If you want to try this

You don't need a big setup. For any prompt you use often:

1. Write 10 situations it should handle, including a few awkward ones. Set two or three aside and don't tune for them. They'll tell you if a change really carries over.
2. Write checks you can answer with yes or no. "Is the date in the first sentence?" beats "Is it helpful?"
3. Run it, then **read the failures yourself** before changing the prompt. Ask who's wrong, the AI or the test.
4. Run it again with no changes, to see how much the score moves on its own.
5. Change one thing. Keep it only if the gain is bigger than that.
6. Pick one goal, and set a minimum for everything else you care about.

If you only do one, do number 3. It's the one that saved me from climbing the wrong hill. ⛰️

_Credit to the Claude team for the [video](https://www.youtube.com/watch?v=rjI-Xieb9v8) and to Lance Martin for the [longer article](https://claude.dev/blog/automating-eval-design-and-hillclimbing/) behind it. Both go deeper than I did here._
