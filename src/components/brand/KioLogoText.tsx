"use client";

import { cn } from "@/lib/utils";

interface KioLogoTextProps {
    className?: string;
}

export function KioLogoText({ className }: KioLogoTextProps) {
    return (
        <span
            className={cn("kio-logo-gradient kio-logo-gradient-wave", className)}
            style={{ fontWeight: 700, letterSpacing: "-0.02em" }}
        >
            KIO
        </span>
    );
}
