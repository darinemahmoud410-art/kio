import { NextRequest } from "next/server";
import { proxyToDjango } from "@/app/api/_proxy";

export async function GET(req: NextRequest, ctx: { params: Promise<{ pk: string }> }) {
    const { pk } = await ctx.params;
    return proxyToDjango(req, {
        pathname: `/api/projects/applications/${pk}/evaluation/`,
    });
}
