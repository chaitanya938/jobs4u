This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Google AdSense

The shared ad component is `src/components/ad-slot.tsx`; placement, enable/disable, responsive slot-ID fallback, publisher, and Auto ads settings are centralized in `src/lib/adsense-config.ts`. Set the public environment variables from `.env.example` in the deployment environment and rebuild/redeploy after changing them.

Create display ad units in AdSense and set the matching `NEXT_PUBLIC_ADSENSE_SLOT_*` value to each unit's numeric slot ID. Optional `_MOBILE` and `_DESKTOP` IDs override the base ID at the matching viewport; when omitted, the base ID is used by the responsive unit. Set an individual `NEXT_PUBLIC_ADSENSE_PLACEMENT_*_ENABLED=false` to turn off that placement, or set `NEXT_PUBLIC_ADSENSE_ENABLED=false` to disable the integration. Auto ads are opt-in with `NEXT_PUBLIC_ADSENSE_AUTO_ADS=true`; review their coverage and density in AdSense before enabling alongside manual units.

`public/ads.txt` is served at `/ads.txt` and currently has no seller declaration. Keep it that way until a new AdSense publisher is approved; then update the `pub-...` value to match that account and verify the file in AdSense.

Ad placements are deliberately omitted when a slot ID is unset. Listing pages add an in-feed slot only after six job cards and a desktop sidebar only when configured; empty job listings do not show ads. The app does not use sticky mobile ads. Compare placement performance in AdSense reports and GA4 using page path, device category, page RPM, viewability, and engagement, and change one placement at a time.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
