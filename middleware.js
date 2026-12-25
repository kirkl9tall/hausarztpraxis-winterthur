import { NextResponse } from 'next/server';

const GONE_PATTERNS = [
  /^\/810(\/.*)?$/i,
  /^\/author(\/.*)?$/i,
  /^\/2-columns-gallery(\/.*)?$/i,
  /^\/columns(\/.*)?$/i,
  /^\/unsere-praxis-in-bildern(\/.*)?$/i,
  /^\/gallery-item(-type)?(\/.*)?$/i,
  /^\/faq(s)?(\/.*)?$/i,
  /^\/full-width-faqs(\/.*)?$/i,
  /^\/category(\/.*)?$/i,
  /^\/freie-stellen(\/.*)?$/i,
  /^\/grippesaison-gesundheitstipps-fur-den-winter(\/.*)?$/i,
  /^\/news(\/.*)?$/i,
  /^\/shortcodes(\/.*)?$/i,
  /^\/thanks(\/.*)?$/i,
  /^\/confirmation(\/.*)?$/i,
  /^\/about(\/.*)?$/i,
  /^\/testimonial(\/.*)?$/i,
  /^\/Neue-Webseite(\/.*)?$/i,
  /^\/feed(\/.*)?$/i,
  /^\/comments\/feed(\/.*)?$/i,
  /^\/galerie(__trashed)?(\/.*)?$/i,
  /^\/wp-(content|admin|includes|json)(\/.*)?$/i,
  /^\/wp-.*\.php$/i,
  /^\/xmlrpc\.php$/i,
];

export function middleware(request) {
  const { pathname, searchParams } = request.nextUrl;

  // 1. Return HTTP 410 Gone for historical WordPress URLs that have no replacement
  for (const pattern of GONE_PATTERNS) {
    if (pattern.test(pathname)) {
      return new NextResponse(null, {
        status: 410,
        statusText: 'Gone',
        headers: {
          'X-Robots-Tag': 'noindex, nofollow',
          'Cache-Control': 'public, max-age=604800, stale-while-revalidate=86400',
        },
      });
    }
  }

  // 2. Redirect legacy emergency / walk-in routes to Akutsprechstunde (301 Permanent)
  if (
    pathname === '/leistungen/notfallpraxis-walk-in' ||
    pathname === '/leistungen/notfallpraxis-walk-in/' ||
    pathname === '/leistungen/walk-in-notfall' ||
    pathname === '/leistungen/walk-in-notfall/' ||
    pathname === '/notfallpraxis-walk-in' ||
    pathname === '/notfallpraxis-walk-in/' ||
    pathname === '/walk-in' ||
    pathname === '/walk-in/' ||
    pathname === '/notfall' ||
    pathname === '/notfall/'
  ) {
    const url = request.nextUrl.clone();
    url.pathname = '/leistungen/akutsprechstunde';
    return NextResponse.redirect(url, 301);
  }

  // 3. Strip WordPress search query params (?s=...)
  if (searchParams.has('s')) {
    const url = request.nextUrl.clone();
    url.searchParams.delete('s');
    url.pathname = '/';
    return NextResponse.redirect(url, 301);
  }

  // 3. Strip WordPress pagination query params (?_page=2)
  if (searchParams.has('_page')) {
    const url = request.nextUrl.clone();
    url.searchParams.delete('_page');
    url.pathname = '/';
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Match all paths except static files, images, and _next
    '/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
  ],
};
