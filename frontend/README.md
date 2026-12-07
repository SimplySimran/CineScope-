# CineScope frontend

A cinematic movie discovery and review experience built with React and Vite. It includes a featured film, trending and popular selections, genre filters, movie detail pages, interactive ratings, reviews, watched status, and recent community reviews.

## Run locally

```sh
npm install
npm run dev
```

## Checks

```sh
npm run lint
npm run build
```

Movie data is currently provided by a small local catalogue. Ratings, reviews, watched status, and the display name are stored in this browser's `localStorage`; they are not shared across browsers or devices. Display names are self-entered and are not authenticated. The login and signup forms remain presentation-only and do not send or store credentials.
