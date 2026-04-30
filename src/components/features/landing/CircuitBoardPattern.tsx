"use client";

import { cn } from "@/lib/utils";

/** Watermark-style circuit motif for hero overlay (SVG). */
export function CircuitBoardPattern({ className }: { className?: string }) {
    return (
        <svg
            className={cn("pointer-events-none select-none text-white", className)}
            viewBox="0 0 800 900"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden
        >
            <g stroke="currentColor" strokeWidth="1.2" opacity="0.9">
                <path d="M120 80h140v90H120zm200 0h160v72H320zm240-20h120v140H560zM80 260h220v110H80zm340 40h280v140H420zM720 340h60v280h-60zM60 460h160v240H60zm220 120h440v260H280zM120 740h560" />
                <circle cx="120" cy="80" r="5" fill="currentColor" />
                <circle cx="260" cy="80" r="5" fill="currentColor" />
                <circle cx="320" cy="80" r="5" fill="currentColor" />
                <circle cx="480" cy="60" r="5" fill="currentColor" />
                <circle cx="560" cy="240" r="5" fill="currentColor" />
                <circle cx="80" cy="260" r="5" fill="currentColor" />
                <circle cx="300" cy="300" r="5" fill="currentColor" />
                <circle cx="700" cy="340" r="5" fill="currentColor" />
                <circle cx="60" cy="460" r="5" fill="currentColor" />
                <circle cx="500" cy="580" r="5" fill="currentColor" />
                <circle cx="120" cy="740" r="5" fill="currentColor" />
                <path d="M400 140v104M540 212h100M640 416v120M380 416H220M220 416V300" strokeDasharray="6 10" />
            </g>
        </svg>
    );
}
