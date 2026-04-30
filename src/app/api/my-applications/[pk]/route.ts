import { NextRequest } from "next/server";
import { proxyToDjango } from "@/app/api/_proxy";

// DELETE /api/my-applications/<pk>/ → Django /api/projects/my-applications/<pk>/

export async function DELETE(
    req: NextRequest,
    ctx: { params: Promise<{ pk: string }> },
) {
    const { pk } = await ctx.params;
    return proxyToDjango(req, { pathname: `/api/projects/my-applications/${pk}/` });
}
