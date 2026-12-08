import { notFound } from 'next/navigation';

/** Any address no page matches: show the localized 404 (`[locale]/not-found.tsx`). */
export default function CatchAll() {
  notFound();
}
