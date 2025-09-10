import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  // A list of all locales that are supported
  locales: ['en', 'fr', 'tr', 'de', 'es', 'it', 'pt', 'ru'],

  // Used when no locale matches
  defaultLocale: 'en'
});

export const config = {
  // Match only internationalized pathnames
  matcher: ['/', '/(tr|en|fr|de|es|it|pt|ru)/:path*']
};
