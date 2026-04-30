"use client";

import type { ComponentPropsWithoutRef } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ButtonLinkProps extends Omit<ComponentPropsWithoutRef<"button">, "children"> {
    text: string;
    variant?: "primary" | "ghost" | "amber";
    size?: "md" | "lg" | "pricing";
    showIcon?: boolean;
}

export function ButtonLink({
    text,
    variant = "primary",
    size = "md",
    showIcon = false,
    className,
    type = "button",
    ...rest
}: ButtonLinkProps) {
    const sizeCls =
        size === "lg"
            ? "px-6 py-3 text-base rounded-xl"
            : size === "pricing"
              ? "px-8 py-3 text-sm rounded-lg w-full"
              : "min-h-12 h-12 px-5 text-[15px] md:text-base rounded-xl";

    const variantCls =
        variant === "primary"
            ? "kio-btn-ai-primary kio-ai-btn-clean rounded-xl border-0 text-white shadow-md hover:text-white"
            : variant === "ghost"
              ? "bg-white border border-gray-300 text-gray-600 hover:bg-gray-50"
              : "bg-transparent border border-amber-400 text-amber-600 hover:bg-amber-50";

    return (
        <button
            type={type}
            className={cn(
                "inline-flex cursor-pointer items-center justify-center gap-2 font-semibold tracking-tight no-underline transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 focus-visible:ring-offset-2",
                "disabled:pointer-events-none disabled:opacity-50",
                sizeCls,
                variantCls,
                showIcon && size !== "pricing" && "min-w-[12.5rem]",
                className,
            )}
            {...rest}
        >
            <span className={cn("min-w-0 truncate", showIcon && "flex-1 text-left")}>{text}</span>
            {showIcon && <ChevronRight className="h-5 w-5 shrink-0 opacity-95" aria-hidden />}
        </button>
    );
}
