---
title: "My AI Coach Failed Its Test, but the Test Was Usually Wrong"
excerpt: "My AI coach failed 12 of 60 test runs. Eight of those were the test's fault. Here are five ways a test like that goes wrong."
coverImage: '/assets/blog/when-my-coach-failed-the-test/cover.jpg'
date: '2026-12-24T01:00:00.000Z'
author:
  name: Greg Hermo
  picture: '/assets/blog/authors/jj.jpeg'
ogImage:
  url: '/assets/blog/when-my-coach-failed-the-test/cover.jpg'
tags: ['nextset', 'ai', 'evals', 'testing', 'building-in-public']
---

On December 18, the AI coach in [NextSet](/posts/how-nextset-was-born) took a test on planning a week and planning a season. 30 made-up situations, two tries each. It passed 48 out of 60.

Then we read the 12 failures ("we" being me and Claude Code). **Eight of them were the test's fault.**

Two days later it happened again on another test, which I wrote about in [my hill climbing post](/posts/hill-climbing-my-ai-coach). That one covers the scores. This one is about the mistakes themselves, because I think anyone who tests an AI will make some of them. (The five below come from both tests and a small trial run before the first one.)

## 1. The test was stricter than my own instructions

My rule for the coach is that it shouldn't add a rest day unless you ask for one or agree to it.

My test said: no rest day, ever. So the coach suggested one, the athlete said yes, the coach saved it, and it failed for doing exactly what I had told it to do.

**The fix:** the test now checks if the rest day was saved *before* the athlete replied.

## 2. The test punished my own example

The coach isn't allowed to promise results on court. "You'll win more matches" is a fail, and it should be.

But then it talked about "fresh legs for the championship", and that failed too. That phrase is in the coach's own guide, as an example of a good way to explain a choice. 🤦‍♂️

**The fix:** spell out both sides. Saying what a week is for is fine. Promising a win isn't.

## 3. My question had two right answers

One of the test messages was: "Just this week, swap the Bulgarian split squats for reverse lunges."

It's Wednesday in the test. Does "this week" end on Sunday, or does it include next Monday? My test wanted Monday changed as well. The coach read it the other way, and honestly, so would many people.

**The fix:** only today's swap is required now.

## 4. The coach was never told

In another case, the athlete has sharp shoulder pain when they serve. The coach is supposed to deal with that first.

The athlete is played by a second AI. In one of the runs, it never mentioned the shoulder. So the coach planned a season for someone who, as far as it knew, was fine.

**The fix:** the athlete now has to bring up the pain in the first reply. If you use an AI to play the customer, read its lines too.

## 5. The grader argued with itself

A third AI grades the conversations. On the second test, it once gave a verdict that didn't match the reason it had written for it.

**The fix:** it now writes the reason first and the verdict after. I can't promise the order is what helps. [One comparison](https://arize.com/blog/evidence-based-prompting-strategies-for-llm-as-a-judge-explanations-and-chain-of-thought/) found little difference. But having the reason written down is how we caught it.

## Isn't that just making the test easier?

It's a fair question, and I worry about it too. If you change the test every time you fail, you'll end up with a perfect score that means nothing.

So here's the rule. **Go back to the instructions the coach was given.** If they allow what it did, the test is wrong. If they don't, the coach is wrong, and the test stays as it is.

Some failures stayed. In one, the athlete was having a stressful week and the coach kept the full sessions anyway. That's a real miss.

After the fixes, my estimate is 56 or 57 out of 60. It's an estimate because we only ran the affected cases again, not all 60.

## Before you fix your AI

For every failure, ask these in order:

1. Do my own instructions allow what it did?
2. Could a reasonable person read the question that way?
3. Did the AI have the information it needed?
4. Does the grader's reason match its verdict?
5. If all of that is fine, now go fix the AI.

Reading 12 conversations takes a while. But eight times out of 12, I would have been teaching a good coach to do something worse.
