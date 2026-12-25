---
title: 'My AI Coach Stopped Reading at 2,048 Characters'
excerpt: 'I wrote 4,915 characters of instructions for the AI coach in NextSet. In Claude, it only saw the first 2,048, and nothing told me.'
coverImage: '/assets/blog/my-ai-coach-stopped-reading-at-2048-characters/cover.jpg'
date: '2026-12-22T03:00:00.000Z'
author:
  name: Greg Hermo
  picture: '/assets/blog/authors/jj.jpeg'
ogImage:
  url: '/assets/blog/my-ai-coach-stopped-reading-at-2048-characters/cover.jpg'
tags: ['nextset', 'ai', 'mcp', 'building-in-public']
---

The AI coach in [NextSet](/posts/how-nextset-was-born) comes with a page of instructions from me. How to handle pain, how fast to add weight, when to ask before changing your plan.

In late November, that page was 4,915 characters long. In Claude, the coach was reading the first 2,048.

The other 2,867 characters, more than half, were cut off. There was no error on my side. I had been writing rules that nobody was reading.

## How the instructions get there

NextSet connects to assistants like Claude through **MCP**, a standard way to give an AI access to other apps. An MCP server can send a list of tools ("get today's workout", "save a session"), plus a block of text called *server instructions* that explains how to use them.

The assistant decides how much of that text it keeps.

We checked in a live Claude Code session. The text just stopped, right around a section called "Progression and load".

## What was missing

The good news is that the rules about pain, and when to send someone to a doctor, were near the top. Those got through.

These didn't:

- Raise the weight one thing at a time.
- Give every loaded exercise a starting weight, and when in doubt, go light.
- Step up to a harder level only when the sore area is quiet.
- How to convert between kilos and pounds.
- Ask before making a change the athlete didn't request.

For a workout coach, that's not the fine print.

The timing made it worse. About two weeks earlier, I had [removed the weight limits from the app itself](/posts/i-deleted-the-smartest-part-of-my-app), so that the coach could make those calls.

## The limits aren't the same everywhere

According to the [Claude Code docs](https://code.claude.com/docs/en/mcp), the limit for server instructions was 2,048 characters before version 2.1.296. It's 4,096 now, and you can change it.

That still wouldn't have saved me. 4,915 is more than 4,096.

And for apps connected through claude.ai, the cut still seems to happen at 2,048. Someone [reported it](https://github.com/anthropics/claude-code/issues/112121) on November 25, the day before I merged my fix, and noted that nothing marks where the text was cut.

Other assistants have their own limits, and I couldn't find a documented number for some of them. My users can connect any of these, so I went with the smallest one I knew of.

## The fix

**1. The important rules go first.** The core that keeps people safe now fits in the first 2,048 characters. Everything after that is a bonus.

**2. The rest gets delivered another way.** Before planning, the coach calls a tool that reads your profile and program. That tool now returns the remaining guidance together with your data. It costs about 2,400 extra characters on each call, which I'm okay with.

**3. A test guards the cut.** It takes the first 2,048 characters and checks that about three dozen key phrases are in there. If I add a nice paragraph at the top and push a safety rule past the line, the test fails.

Here's the idea, simplified:

```js
const visible = instructions.slice(0, 2048)

for (const phrase of mustBeSeen) {
  expect(visible).toContain(phrase)
}
```

We also trimmed the text. The whole thing went from 4,915 characters to 3,697.

One honest gap: when I merged this on November 26, the tests passed, but I hadn't yet watched the new version arrive in a live chat.

## If you're building an MCP server

1. **Count your characters.** Do it today, it takes a minute.
2. **Ask the assistant what it sees.** Connect your server and ask it to repeat the last sentence of the instructions. If it isn't your last sentence, you have the same problem.
3. **Write it like a news story.** Most important things first, so a cut from the bottom hurts less.
4. **Put a test on it.** You will forget. I would.

I used to read my instructions from top to bottom and think, "yes, the coach knows this." What I wrote and what the AI received were two different documents, and I had only ever checked one of them.
