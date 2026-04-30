import { NextRequest } from "next/server";
import { proxyToDjango } from "@/app/api/_proxy";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ pk: string }> }) {
    const { pk } = await params;
    return proxyToDjango(req, {
        pathname: `/api/projects/applications/${pk}/update-status/`,
    });
}
