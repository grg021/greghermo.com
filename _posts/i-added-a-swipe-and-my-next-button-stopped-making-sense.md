---
title: 'I Added a Swipe, and My Next Button Stopped Making Sense'
excerpt: 'I added swiping between exercises to my workout app, and the button I had tapped for weeks suddenly confused me. It took three tries in one day to fix.'
coverImage: '/assets/blog/i-added-a-swipe-and-my-next-button-stopped-making-sense/cover.jpg'
date: '2027-01-02T00:00:00.000Z'
author:
  name: Greg Hermo
  picture: '/assets/blog/authors/jj.jpeg'
ogImage:
  url: '/assets/blog/i-added-a-swipe-and-my-next-button-stopped-making-sense/cover.jpg'
tags: ['nextset', 'building-in-public', 'product']
---

On the morning of December 31 I asked for one small thing in [NextSet](/posts/how-nextset-was-born): let me swipe left or right to move between exercises in the middle of a workout.

About three hours later it was in the code. It worked. And now a button I had been tapping for weeks didn't make sense to me anymore.

## What "Next" used to mean

When you finish a set, you tap a big button and the app saves it. That button said **Next**.

It was never a great name for "save this set", but it didn't matter. Tapping it was the normal way forward, so "next" and "I'm done with this one" were the same thing.

Then came the swipe. Now there were two ways to go forward:

- **Swipe:** look at another exercise. Nothing is saved.
- **Next:** save this set, then move on.

One of them counts your work and the other doesn't, and the one that counts was called "Next". I hadn't touched the button. I had changed what was around it.

## Three tries in one day

![The button in four versions: Next, then Set done with a solid check, then a grey button with an empty circle, then a lime button with a faint check in a ring](/assets/blog/i-added-a-swipe-and-my-next-button-stopped-making-sense/buttons.png)
_Redrawn from the app's code, not screenshots._

**1. Lime green, with a check mark.** It said "Set done", which is a better name. But a bright button with a check on it looked like I had *already* done the set. 😃 (Right after it came a plain "Log set" with no icon. That one lasted about six minutes.)

**2. Grey, with an empty circle.** Like a to-do item: you tap it, it fills with green and gets its check. That solved the "already done" problem, and it's what we merged at 1:27 PM. But grey made it look like the less important button, and it's the most important one on the screen.

**3. Lime again, with a faint check waiting inside a ring.** The color says "this is the button". The empty ring says "not yet". Tap it, and the ring fills in. That was a little after 10 PM, on New Year's Eve.

The one that stayed is a mix of the first two. I don't think we would have found it without trying both.

## The timed ones still say Next

If you're holding a plank, the clock already knows when you're done. So on timed sets the button is still called Next, because there it really does mean next.

## It looked fine in the browser

The same change added a line at the top that shows which exercise you're on. It was checked in a browser first and looked right. On my iPhone, it ran off the edge of the screen.

It was a quick fix, but the browser was never going to tell me. I had to hold the phone.

## If you're adding a shortcut to your app

1. **Look at the old buttons again.** When there's a new way to do something, ask what the old way means now.
2. **Name the button after what it does to your data.** "Set done" tells you something gets saved. "Next" doesn't.
3. **Check if "ready to tap" looks like "already done".** Color and check marks say a lot before anyone reads the word.
4. **Try it on a real phone**, doing the real thing.

I don't think the button is final. It only went out to phones yesterday. But for now, when I tap it, I know what I'm telling it.
