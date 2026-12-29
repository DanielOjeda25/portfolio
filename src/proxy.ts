import { NextResponse, type NextRequest } from "next/server";

/** First visit to "/": Spanish browsers go to "/es". Choosing a language is remembered. */
export function proxy(request: NextRequest) {
  const chosen = request.cookies.get("lang")?.value;
  const browser = request.headers.get("accept-language")?.trim().toLowerCase() ?? "";
  const spanish = chosen ? chosen === "es" : browser.startsWith("es");
  const response = spanish ? NextResponse.redirect(new URL("/es", request.url)) : NextResponse.next();
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = { matcher: "/" };
