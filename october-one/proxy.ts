import createMiddleware from "next-intl/middleware";
import type { NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  // English is the default: ignore the browser language and use only the visitor's saved choice.
  request.headers.delete("accept-language");
  return intl(request);
}

export const config = { matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"] };
