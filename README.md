<p align="center">
  <img width= '400' src=".github/tomatochat_long.png">
</p>

<h3 align="center">
  Start your convo, with fun and aesthetic conversations.
</h3>

## TomatoChat

TomatoChat - Aesthetic social media with messenger featuring minimal designs. <br />
Discover the world of simplicity.

## Technologies Used

- NextJS
- Prisma
- React Query w/ Infinite Scroll
- TailwindCSS
- Cloudflare D1

Visit TomatoChat [tomatochat.vercel.app](https://tomatochat.vercel.app/)

Designed and developed with 5% of 🧠 by Jerome Villaruel **VEOSCRIPT**.

> Still in Development

## Local development

```bash
npm install
npm run dev
```

Authentication is handled by Better Auth at `/api/auth/*`. Google is the only enabled social provider. Add `http://localhost:3000/api/auth/callback/google` to the Google OAuth client, plus the same callback path on the production domain.

## Cloudflare Workers deployment

This project uses the OpenNext Cloudflare adapter. Configure the production secrets before deploying:

```bash
npx wrangler secret put BETTER_AUTH_SECRET
npx wrangler secret put GOOGLE_CLIENT_ID
npx wrangler secret put GOOGLE_CLIENT_SECRET
npx wrangler secret put IMGBB_API
npm run deploy
```

The database is a fresh Cloudflare D1 instance bound as `DB`. Create it with `npx wrangler d1 create tomatochat-db`, copy the returned database ID into `wrangler.jsonc`, then apply the generated migration with `npx wrangler d1 migrations apply tomatochat-db --local` and `--remote`.
