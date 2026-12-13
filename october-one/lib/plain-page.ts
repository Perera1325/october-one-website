// Small standalone pages opened from email links. No scripts, no tracking, not indexed.
export const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function plainPage(lang: string, title: string, inner: string, status = 200) {
  const html = `<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title} | October One</title><style>body{background:#000;color:#fff;font:18px/1.6 system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;text-align:center;padding:1.5rem;box-sizing:border-box}main{max-width:36rem}h1{font:300 2.5rem/1.1 Georgia,serif}h2{font:300 1.6rem/1.2 Georgia,serif;margin:2rem 0 .5rem}button{font:inherit;background:#fff;color:#000;border:0;padding:.8rem 1.8rem;cursor:pointer}a{color:#a98bff}</style><main><h1>${title}</h1>${inner}<p><a href="/${lang}">October One</a></p></main></html>`;
  return new Response(html, { status, headers: { "Content-Type": "text/html; charset=utf-8", "Referrer-Policy": "no-referrer", "Cache-Control": "no-store" } });
}
