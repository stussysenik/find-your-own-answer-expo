import { ConvexReactClient } from 'convex/react';

const url = process.env.EXPO_PUBLIC_CONVEX_URL;

if (!url) {
  console.warn(
    '[fyoa] EXPO_PUBLIC_CONVEX_URL is not set. Run `pnpm backend:dev` and copy the ' +
      'CONVEX_URL into apps/mobile/.env.local.',
  );
}

export const convex = new ConvexReactClient(url ?? 'https://example.convex.cloud', {
  unsavedChangesWarning: false,
});
