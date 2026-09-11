import { createServerClient } from '@supabase/ssr';
import { NextResponse } from 'next/server';
import { defaultLocale, siteLocales } from './lib/locale';
const localePattern = siteLocales.join('|');
export default async function proxy(request) {
  let response = NextResponse.next({ request });
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, { cookies: { getAll: () => request.cookies.getAll(), setAll: (items) => { items.forEach(({ name, value, options }) => { request.cookies.set(name, value); response.cookies.set(name, value, options); }); } } });
  const { data: { user } } = await supabase.auth.getUser();
  const pathname = request.nextUrl.pathname;
  const isMemberRoute = new RegExp(`^/(?:(?:${localePattern})/)?member(?:/.*)?$`).test(pathname);
  if (isMemberRoute && !user) { const locale = pathname.match(new RegExp(`^/(${localePattern})`))?.[1] || defaultLocale; const url = request.nextUrl.clone(); url.pathname = `/${locale}/sign-in`; return NextResponse.redirect(url); }
  const localeMatch = pathname.match(new RegExp(`^/(${localePattern})(?:/|$)`));
  if (localeMatch) { const headers = new Headers(request.headers); headers.set('x-site-locale', localeMatch[1]); return NextResponse.next({ request: { headers } }); }
  if (!pathname.startsWith('/api')) { const url = request.nextUrl.clone(); url.pathname = pathname === '/' ? `/${defaultLocale}` : `/${defaultLocale}${pathname}`; return NextResponse.redirect(url); }
  return response;
}
export const config = { matcher: ['/((?!_next|.*\\..*).*)', '/(api|trpc)(.*)'] };
