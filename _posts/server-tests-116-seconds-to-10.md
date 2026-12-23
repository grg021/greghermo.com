---
title: "How I Made My Database Tests 10 Times Faster"
excerpt: "Every test was starting its own Postgres. Now they share one and empty it in between. Here is the code, and the part to be careful with."
coverImage: '/assets/blog/server-tests-116-seconds-to-10/cover.jpg'
date: '2026-12-24T08:00:00.000Z'
author:
  name: Greg Hermo
  picture: '/assets/blog/authors/jj.jpeg'
ogImage:
  url: '/assets/blog/server-tests-116-seconds-to-10/cover.jpg'
tags: ['nextset', 'testing', 'programming', 'building-in-public']
---

On November 10, I wanted the tests for [NextSet](/posts/how-nextset-was-born) to run on every pull request.

The server tests took **116 seconds** on my machine. On GitHub, the whole test job took **13 minutes**.

Nobody waits 13 minutes happily. You start something else, and then you forget what you were checking.

## Where the time went

The tests use [PGlite](https://pglite.dev/docs/about), which is Postgres packed to run inside Node. There's no Docker and no database to install.

Each test got its own fresh database, so no test could mess up another one:

```ts
export async function freshDb() {
  const db = drizzle({ client: new PGlite(), schema })
  await migrate(db, { migrationsFolder })
  return db
}
```

It's clean, and it's slow. Starting a PGlite took about **one second**, and more when many test files were running side by side. We were paying that for every single test.

Emptying a database that's already running takes a few milliseconds.

## The fix

Start one database per worker, set it up once, and clear it before each test:

```ts
let shared

async function boot() {
  const client = new PGlite()
  const db = drizzle({ client, schema })
  await migrate(db, { migrationsFolder })
  const { rows } = await client.query(
    `select quote_ident(tablename) as name
     from pg_tables where schemaname = 'public'`
  )
  return { client, db, tables: rows.map((r) => r.name).join(', ') }
}

export async function freshDb() {
  shared ??= boot()
  const { client, db, tables } = await shared
  await client.exec(`TRUNCATE ${tables} RESTART IDENTITY CASCADE`)
  return db
}
```

(If your migrations also insert rows, put those back after the `TRUNCATE`. We had one.)

The tests didn't change. They still call `freshDb()` and get an empty database.

There's one more setting. Vitest normally gives every test file its own clean environment, so `shared` would start from zero in each file. Turning off [`isolate`](https://vitest.dev/config/isolate) lets the files in a worker use the same one.

## The results

| | Before | After |
|---|---|---|
| Server tests, my machine | 116 s | about 10 s |
| All tests, my machine | about 2 min | 15 s |
| Test job on GitHub | 13 min | 78 s |

Same tests, none removed.

## The part to be careful with

Fast tests that lie are worse than slow ones. Once tests share something, one of them can pass only because of what another one left behind.

So we did two things before trusting it:

- **Six files kept their own environment.** They replace modules or change environment variables, and that can leak into other files. Vitest's [own recipe](https://vitest.dev/guide/recipes/disable-isolation) warns about the same thing. They're a bit slower, and that's okay.
- **We ran everything several times,** with two workers like on GitHub, with the default number, and in a shuffled order. If a test depends on its neighbor, shuffling is a good way to catch it.

All 1,411 tests passed each time.

This also only works because the tests inside one file run one after the other. If yours run at the same time in the same file, they'd be emptying each other's tables.

## Try it on yours

1. **Time one test that does almost nothing.** If it takes a second, you're paying for setup and not for the test.
2. **Find what gets created again every time.** A database, a browser, a server.
3. **Create it once and reset it** instead.
4. **Shuffle the order** before you trust the result.

The same idea works with regular Postgres, and in Laravel, `RefreshDatabase` does something close to it: it migrates once, then wraps each test in a transaction.

So the idea isn't new. I just hadn't carried it over to this project until the 13 minutes showed up. 😅
