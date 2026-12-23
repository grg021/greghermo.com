---
title: "How I Got Claude to Send a Workout to My Phone, in About a Day"
excerpt: "On November 5 I had a brainstorm and an empty repo. By 6:17 the next morning, Claude had written a workout and it was on my phone."
coverImage: '/assets/blog/from-idea-to-claude-writing-my-workout/cover.jpg'
date: '2026-12-24T00:00:00.000Z'
author:
  name: Greg Hermo
  picture: '/assets/blog/authors/jj.jpeg'
ogImage:
  url: '/assets/blog/from-idea-to-claude-writing-my-workout/cover.jpg'
tags: ['nextset', 'ai', 'mcp', 'building-in-public']
---

On November 5, at 10:56 AM, I made the first commit for [NextSet](/posts/how-nextset-was-born). At that point it was a brainstorm document and an idea: I tell my AI how my day looks, it writes a workout, and I follow it on my phone.

By 6:17 AM the next day, that was working. I asked Claude for a 45-minute session, pulled down to refresh the app, and there it was.

A lot of it has changed since. But the order we did things in is the part I'd keep.

## The part that could kill the idea

A workout app has a lot of parts I already knew we could build. Timers, a list of exercises, a database. I've been doing this for a long time.

There was one part I wasn't sure about. Could the Claude I already use, on the web and on my phone, sign in to **my** server, know that it's me, and save a workout there?

If the answer was no, the rest of the app didn't matter. So that went first.

(My first pick was actually Grok, because my tennis history was already in there. But my account didn't have the option to add a custom connector, so I switched to Claude the same day.)

## A fake app with a real connection

The first thing we put online had no app at all ("we" being me and Claude Code). It was a small server with three tools:

- Who am I?
- What's today's workout?
- Save this as today's workout.

The workout was a made-up one, kept in memory. The sign-in was real.

Then I went through a short checklist in Claude. Can I connect it? Does it know my account? If I ask for a 15-minute session, does it save one? If a session is too long and my server refuses it, can Claude explain why?

It wasn't all smooth. The deploy failed twice over folder settings, and the sign-in service had the options we needed switched off by default. Much better to find that out with three fake tools than with a finished app.

By 12:44 PM, less than two hours after the first commit, the checklist had passed on both the web and my phone.

## Then the rest of the day

With that settled, the order was easy:

1. **The player.** An app that plays a workout, even offline. Merged at 5:35 PM.
2. **Saving and syncing.** A real database, and a phone that keeps up with it. Merged at 8:24 PM.
3. **The real coach.** The three fake tools became ten real ones. Merged at 6:04 AM.

Thirteen minutes later, the test was written down as passed.

That first day had 113 commits, most of them written with Claude.

## What "working" didn't mean

One good session on one phone is a very small claim. Four of the ten tools hadn't been tried from a real chat yet, only in automated tests.

And some of what we built that day was wrong. I had surrounded the coach with hard rules in the app, and five days later [I deleted them](/posts/i-deleted-the-smartest-part-of-my-app).

It's been about seven weeks, and NextSet is still in testing. The first day was the fast part.

## If you're starting something

1. **Write down the one thing that would end the project if it didn't work.** For me it was a connection. For you it may be a price, a permit, or whether anyone says yes.
2. **Build only that, and fake everything around it.** Ours had three tools and a made-up workout.
3. **Test it where it will really be used.** I checked on my phone too, not only on my laptop.
4. **Write the pass or fail list before you start.** It's harder to talk yourself into a "yes" that way.

The timers could wait. I already knew how to count to 30. 😄
