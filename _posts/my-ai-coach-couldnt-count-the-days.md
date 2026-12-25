---
title: "My AI Coach Couldn't Count the Days to Saturday"
excerpt: "I asked for a light Friday before a Saturday match. In 2 of 9 tests, my AI coach lightened Wednesday too. Here's what happened and what fixed it."
coverImage: '/assets/blog/my-ai-coach-couldnt-count-the-days/cover.jpg'
date: '2026-12-26T01:00:00.000Z'
author:
  name: Greg Hermo
  picture: '/assets/blog/authors/jj.jpeg'
ogImage:
  url: '/assets/blog/my-ai-coach-couldnt-count-the-days/cover.jpg'
tags: ['nextset', 'ai', 'evals', 'testing', 'building-in-public']
---

It's Wednesday. You have a match on Saturday. How many days away is it?

Three. You didn't even have to think about it.

My AI coach got this wrong. Not every time, which is the annoying part.

## The test

On December 23 we were testing new match rules for the coach in [NextSet](/posts/how-nextset-was-born). One of them says that **two days before a match**, you still do your planned sets, but jumps are cut down to a short primer.

In one of the test cases, it's Wednesday, and a made-up athlete writes:

> I have a match on Saturday, keep Friday light.

That's a small request. The coach should change Friday and leave everything else alone.

In 7 of 9 runs, it did. In the other 2, it also went into Wednesday and cut the jumps, because the match was "two days away."

It wasn't. Two days before Saturday is Thursday.

## The miss that almost got away

I work with several Claude threads at once. One of them looked at this result and explained it away: the rules allow lighter jumps near a match, so the coach did nothing wrong.

It sounded reasonable. It was also wrong, and it only sounded right if you didn't count.

The thread that had written the rules went back and checked the dates. Wednesday was three days out, so the rule didn't apply. It was a real miss.

I've written before about [failures that turned out to be the test's fault](/posts/hill-climbing-my-ai-coach). This one goes the other way. When you've just learned that your tests can be wrong, it gets easier to blame the test. Check first, both ways.

## The fix

We didn't add any date code. We changed the instructions, so the coach works out the dates before it uses the rule:

> Before using the match rules, work out the dates: for a Tuesday match, two days before is Sunday and the day before is Monday. Saturday is 3 days out, so that match changes nothing there.

And where the rule itself says "match in 2 days", it now says "count by date", with the same example.

Two things about this:

- **It gives an example, not only a rule.** "Two days before" can be read more than one way. "For a Tuesday match, that's Sunday" can't.
- **It names the day that doesn't count.** The mistake was one day too early, so the example says what happens one day too early: nothing.

Notice that the example uses a Tuesday match, while the test uses Saturday. If the test's own answer were in the instructions, passing wouldn't prove much.

Then we ran the same case 10 more times. It left Wednesday alone in all 10.

## Is it fixed for good?

I can't promise that. If a mistake shows up 2 times in 9, you'd expect to get 10 clean runs by luck about 8% of the time. So this is good evidence, not proof. The case stays in the test set, so if the coach goes back to miscounting, there's a fair chance we'll see it.

Would I have caught this without a test? Probably not. A workout with fewer jumps on a Wednesday looks perfectly normal. No error, no crash. You'd just train a little less than you should have, and not know why.

## If your AI works with dates

1. **Make it write the dates out first.** "Match: Saturday 19. Two days before: Thursday 17." Then let it decide.
2. **Give one worked example,** including a day that's close but doesn't count.
3. **Don't use your test's answer as the example.**
4. **Run it more than once.** If I had run this case one time, I'd most likely have seen a pass.

This works in a normal chat too. The next time you ask an AI to plan your week around something, ask it to list the dates first. It takes one line, and it's easy to check. 🎾
