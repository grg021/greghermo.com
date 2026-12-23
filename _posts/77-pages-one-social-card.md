---
title: "Why Every Page on My Next.js Site Had the Same Link Preview"
excerpt: "Every guide on my site looked the same when you shared it: a card that said NextSet, and nothing about the page."
coverImage: '/assets/blog/77-pages-one-social-card/cover.jpg'
date: '2026-12-24T06:00:00.000Z'
author:
  name: Greg Hermo
  picture: '/assets/blog/authors/jj.jpeg'
ogImage:
  url: '/assets/blog/77-pages-one-social-card/cover.jpg'
tags: ['nextset', 'react', 'programming', 'building-in-public']
---

By December 21, the [NextSet](/posts/how-nextset-was-born) website had 77 pages. Workout guides, programs, calculators, comparisons.

If you shared any of them in a chat, the preview had one title: **Nextset**.

You could send a friend a guide about deload weeks, and the card wouldn't say a word about deload weeks. Every page except the homepage had this problem, and I hadn't noticed.

## Before and after

This is what the deload guide told chat apps and social networks about itself (trimmed):

```html
<!-- before -->
<meta property="og:title" content="Nextset" />
<meta property="og:description"
  content="The workout tracker your AI can edit." />

<!-- after -->
<meta property="og:title"
  content="Deload Week: What It Is, When to Take One and How to Do It" />
<meta property="og:url"
  content="https://www.gonextset.com/guides/deload-week" />
```

The page itself was fine. It had its own title in the browser tab and in Google. Only the sharing part was wrong, which is why it's so easy to miss.

## Why it happened

The site runs on Next.js. You can set the page title and the social card in a shared layout, and then each page adds its own details.

I had set the card once, in the layout. Each page set its own `title` and `description`. I assumed the card would follow.

It doesn't. According to [the docs](https://nextjs.org/docs/app/api-reference/functions/generate-metadata#merging), metadata is merged **shallowly**. If a page doesn't set `openGraph`, it inherits the layout's whole `openGraph`, title included. And if it does set it, it replaces the whole thing, so you lose the site name and anything else you had there.

So you can't fix it by adding only a title to each page. You have to send the full card every time.

## The fix

One small function that builds the card from what the page already has. Simplified, it looks like this:

```ts
export function pageMetadata(m) {
  const title = m.title.absolute
  const description = m.description
  const url = m.alternates.canonical

  return {
    ...m,
    openGraph: { title, description, url, siteName: 'Nextset', images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE] },
  }
}
```

Then every page wraps its metadata in it. A test goes through the pages and fails if one of them doesn't, so page 78 can't bring the bug back.

It's not perfect. All the pages still share the same **picture**. The words are right now, but the image is still the general one.

## How we found it

Nobody was looking for it. I had asked Claude to write down our rules for site pages: how long a title can be, what every page needs, what to check before it goes live.

To write "every page needs a social card", you have to go and see if every page has one.

The same document turned up another problem: **35 of the 77 titles were longer than 60 characters**, so they could get cut off in search results. We shortened those too. The rules were merged at 6:33 AM, and the fixes by 10:16 AM.

I've had this happen with code as well. You write the documentation, and halfway through a sentence you realize that it isn't true.

## Check yours

It takes a minute:

1. Take a link from your site. **Not the homepage.** Mine was the one page that looked right.
2. Paste it in a chat with yourself, and look at the card.
3. Or use the terminal:

```bash
curl -s https://your-site.com/some-page | grep -o '<meta property="og:[^>]*>'
```

4. If you see your homepage's title, you have the same problem I had.

If you fix it, some apps keep the old card for a while, so don't panic if it doesn't change right away.
