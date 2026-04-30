import { NextRequest } from "next/server";
import { proxyToDjango } from "@/app/api/_proxy";

export async function GET(req: NextRequest, ctx: { params: Promise<{ sessionId: string }> }) {
    const { sessionId } = await ctx.params;
    return proxyToDjango(req, { pathname: `/api/stripe/verify-session/${sessionId}/` });
}
