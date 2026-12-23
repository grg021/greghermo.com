---
title: "Why My Typing Animation Stuttered on Android, and How I Fixed It"
excerpt: "A small typing animation came out in bursts on Android. The fix was to stop typing, and slide a cover off the text instead."
coverImage: '/assets/blog/why-the-typing-stuttered-on-android/cover.jpg'
date: '2026-12-24T07:00:00.000Z'
author:
  name: Greg Hermo
  picture: '/assets/blog/authors/jj.jpeg'
ogImage:
  url: '/assets/blog/why-the-typing-stuttered-on-android/cover.jpg'
tags: ['nextset', 'react-native', 'expo', 'building-in-public']
---

When you open [NextSet](/posts/how-nextset-was-born) for the first time, a chat bubble types out a message, the way you'd ask your AI for a workout: "Leg day. Beat last week's squats."

![The Welcome screen in NextSet, with the message in the white bubble](/assets/blog/why-the-typing-stuttered-on-android/welcome.jpg)

On Android, the letters came out in bursts.

The whole animation takes less than a second. But it's also the first thing you see, and a stutter there says "cheap app" before you've even tapped a button.

## What the code was doing

The obvious way to build this in React Native is to keep a clock in state and update it on every frame:

```tsx
// Simplified
const [t, setT] = useState(0)

const tick = () => {
  setT(performance.now() - start)
  requestAnimationFrame(tick)
}

return (
  <Text>
    <Text>{typed(t)}</Text>
    <Text style={{ color: 'transparent' }}>{rest(t)}</Text>
  </Text>
)
```

The whole message is there from the start, and the letters you haven't "typed" yet are transparent. That way the bubble doesn't change size and words don't jump to the next line. That part was good.

The problem is how much work happens for each letter. Every frame:

1. React renders the text again.
2. Android lays out the text again, even if nothing moved.
3. The layout reports back, so we can place the cursor.
4. That report updates the state, which means two more renders.

At 60 frames per second, you have about 16 milliseconds for all of that. When it takes longer, frames get dropped, and you see a burst.

## Stop typing

The fix was to stop changing the text.

Now the message is drawn **once**, complete. On top of each line there's a cover in the same color as the bubble. The cover slides to the right, and the letters show up from under it. A soft edge on the cover makes them fade in.

It looks like typing, but really it's a curtain. 😄

```tsx
// Simplified
const front = useSharedValue(0)

const cover = useAnimatedStyle(() => ({
  transform: [{ translateX: front.value }],
}))

return (
  <View>
    <Text>{message}</Text>
    <Animated.View style={[styles.cover, cover]} />
  </View>
)
```

Two things make this cheap:

- **It only moves something.** Moving a box doesn't need a new text layout. The [Reanimated docs](https://docs.swmansion.com/react-native-reanimated/docs/guides/performance/) recommend `transform` for the same reason.
- **It doesn't go through React.** Reanimated runs the movement on the UI thread, so it stays smooth even when the JavaScript side is busy.

To keep the rhythm of real typing, we measure where each letter ends, once, before the animation starts. Then the cover knows where to be and when.

## What we broke along the way

A cover only works if it really covers. When the whole bubble faded in, the cover was half transparent for a moment too, so you could see the full message through it. The review caught that one, and now the bubble fades in as a single layer.

There's also a backup. If the measuring ever gets stuck, the text just shows up after 600 milliseconds. A missing animation is fine. An empty bubble isn't.

It's more code than before (321 lines added, 90 removed, for one bubble). I'm not going to pretend that's a great trade everywhere. For the first screen of the app, I think it's worth it.

I also don't have a frame rate to show you. We ran a release build on a real Android phone, a OnePlus, and checked the typing by eye.

## If your animation stutters

1. **Test on a real Android phone, with a release build.** This one only bothered us on Android.
2. **Look for `setState` inside `requestAnimationFrame`.** It's the first thing I'd check.
3. **Ask if you can move something instead of redrawing it.** A cover, a mask, a slide.

The best way to animate the text was to leave the text alone.
