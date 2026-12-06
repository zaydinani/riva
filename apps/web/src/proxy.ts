import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

// Sends visitors without a language prefix to /en, /fr or /ar (browser language, else English).
export default createMiddleware(routing);

export const config = {
  // Everything except API routes, Next internals, the generated icons and files with an
  // extension. The backslash is doubled: in a plain string `\.` would be read as `.` and skip
  // every path but `/`.
  matcher: '/((?!api|_next|_vercel|icon|apple-icon|.*\\..*).*)',
};
