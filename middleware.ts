export const config = {
  matcher: [
    '/wp-admin/:path*', '/wp-content/:path*', '/wp-includes/:path*',
    '/wp-login.php', '/wp-json/:path*', '/wp-sitemap.xml', '/xmlrpc.php',
    '/feed/:path*', '/comments/feed/:path*',
    '/category/:path*', '/tag/:path*', '/author/:path*',
    '/sample-page', '/index.php',
  ],
};

export default function middleware() {
  return new Response(
    '<!doctype html><meta name="robots" content="noindex"><title>Gone</title>',
    {
      status: 410,
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'x-robots-tag': 'noindex',
      },
    },
  );
}
