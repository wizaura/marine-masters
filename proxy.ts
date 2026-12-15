import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const CANONICAL_HOST = "shipsparesworldwide.com";

/**
 * Sends http:// and www. traffic to https://shipsparesworldwide.com.
 * Other hosts (localhost, workers.dev previews) are left alone.
 */
export function proxy(request: NextRequest) {
    const host = request.headers.get("host")?.toLowerCase().split(":")[0];

    const isWww = host === `www.${CANONICAL_HOST}`;

    // Cloudflare sets x-forwarded-proto to the scheme the visitor used.
    const isHttp =
        host === CANONICAL_HOST &&
        request.headers.get("x-forwarded-proto") === "http";

    if (!isWww && !isHttp) return NextResponse.next();

    const { pathname, search } = request.nextUrl;

    return NextResponse.redirect(
        `https://${CANONICAL_HOST}${pathname}${search}`,
        301
    );
}

export const config = {
    matcher: ["/((?!_next/static).*)"],
};
