---
title: 'One Line Hid My Page From Google'
excerpt: 'I blocked /mcp in robots.txt, and it kept my new page out of Google too. Here is why it happened, the one-character fix, and how to check your own site.'
coverImage: '/assets/blog/one-line-hid-my-page-from-google/cover.jpg'
date: '2026-12-26T03:00:00.000Z'
author:
  name: Greg Hermo
  picture: '/assets/blog/authors/jj.jpeg'
ogImage:
  url: '/assets/blog/one-line-hid-my-page-from-google/cover.jpg'
tags: ['nextset', 'building-in-public', 'testing']
---

On December 11 I found out that the one page I wanted Google to show was a page I had told Google to stay away from.

The page is `/mcp-fitness-server`, for people looking for a workout tracker that their AI can connect to. That's exactly what [NextSet](/posts/how-nextset-was-born) is. After 28 days, it had zero impressions.

Search Console said "Discovered - currently not indexed." In other words: I know it exists, I haven't read it.

## The line

NextSet has an address that AI assistants connect to, `/mcp`. There's nothing there for a person to read, so I had asked search engines to skip it in `robots.txt`:

```
Disallow: /mcp
```

It looks right, but robots rules match by **prefix**. This doesn't mean "the page /mcp." It means "anything that starts with /mcp."

And `/mcp-fitness-server` starts with /mcp. 🤦

## The fix

One character:

```
Disallow: /mcp$
```

The `$` means "and it ends here." Google explains it in its [robots.txt documentation](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt).

One character is easy to lose again, so we added a small test with it. It takes every page in our sitemap and checks that `robots.txt` doesn't block it. If a page is in the sitemap, I want it found. If it's also blocked, one of those is wrong, and now I'll know before Google does.

The test fails on the old rule and passes on the new one.

## What happened next

The fix went out on December 11 at 5:52 PM. The first impression showed up that same day.

From December 11 to 18 (the latest numbers I have):

- **Indexed:** yes
- **Impressions:** 60
- **Average position:** 66
- **Clicks:** 0

So please don't call this a success story yet. Position 66 is somewhere around page seven, and nobody goes to page seven. 😄

But people are searching for what it's about ("fitness mcp server" is one of the searches), and the page is at least in the race now. Before, it was locked in the car.

## Check yours

It takes two minutes:

1. Open `yoursite.com/robots.txt`.
2. Read every `Disallow` line as "anything that *starts with* this."
3. Then look at your list of pages again.

If you have `Disallow: /app` and a page called `/apple-watch`, well, now you know.
