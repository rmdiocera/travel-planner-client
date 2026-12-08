# Dayfarer

A travel planner for organizing trips into itineraries. This repository is the frontend, built with Nuxt 4 and Nuxt UI. It talks to a separate [Laravel API](https://github.com/rmdiocera/rd-travel-planner).

![Welcome page](.github/screenshot.png)

![Itineraries page](.github/screenshot2.png)

![Trip planning page](.github/screenshot3.png)

## Features

- **Itineraries**: create, edit and delete trips with a name and dates. Trips are grouped into Ongoing, Upcoming and Past, and past trips are read-only.
- **Per-day planning**: Add stops you plan to visit for each day of your trip. Create lists and add a place you or your friends might consider visiting, checklist for things you want to buy, and a note for writing important details

## Status

Dayfarer is still in development.

## Tech stack

- [Nuxt 4](https://nuxt.com) and Vue 3, with TypeScript
- [Nuxt UI 4](https://ui.nuxt.com) and Tailwind CSS 4
- `nuxt-auth-sanctum` for cookie-based sessions with the Laravel API (Sanctum and Fortify)
- VueUse, `@internationalized/date` and `@nuxt/image`
- Vitest, Vue Test Utils and happy-dom for tests, and ESLint

## Testing

The tests run on Vitest, split into three projects:

- **unit**: plain functions, without Nuxt
- **nuxt**: component and page tests in a Nuxt environment
- **e2e**: requests to the real Laravel API, which create and clean up their own data

```bash
npx vitest run --project unit --project nuxt   # no backend needed
npm run test:run                                # all three; e2e needs the API running
```

The e2e tests also need a test user and some seeded data. See [CLAUDE.md](CLAUDE.md).

## Running locally

Requires Node.js (developed on 24) and the Laravel API running at `http://localhost:80`, with `localhost:3000` allowed for cookie sessions.

```bash
npm install
npm run dev    # http://localhost:3000
```
