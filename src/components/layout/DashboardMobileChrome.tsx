"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { Bell, LogOut } from "lucide-react";
import { KioLogoText } from "@/components/brand/KioLogoText";
import type { SidebarLink as ISidebarLink } from "@/types";
import { isNavActive } from "@/lib/nav-active";

type Props = {
    topLinks: ISidebarLink[];
};

export function DashboardMobileChrome({ topLinks }: Props) {
    const pathname = usePathname();

    return (
        <>
            {/* topbar */}
            <header className="md:hidden flex h-14 shrink-0 items-center justify-between border-b border-border bg-white px-4 dark:bg-neutral-900">
                <Link href={pathname.startsWith("/candidate") ? "/candidate/dashboard" : "/company/dashboard"} prefetch={true} className="flex items-center gap-2 no-underline">
                    <Image src="/logo.svg" alt="" width={24} height={24} className="h-6 w-6 object-contain" />
                    <KioLogoText className="text-lg" />
                </Link>
                <button type="button" aria-label="Notifications" className="flex h-9 w-9 items-center justify-center text-muted-foreground">
                    <Bell className="h-5 w-5" strokeWidth={1.75} />
                </button>
            </header>

            {/* bottomnav */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 z-[200] flex h-16 items-center justify-around border-t border-border bg-white pb-[env(safe-area-inset-bottom)] dark:bg-neutral-900">
                {topLinks.map((link, idx) => {
                    const active = isNavActive(pathname, link.href);
                    const iconEl = React.isValidElement(link.icon)
                        ? React.cloneElement(link.icon as React.ReactElement<{ className?: string }>, {
                              className: `h-5 w-5 shrink-0 ${active ? "text-primary" : "text-muted-foreground"}`,
                          })
                        : link.icon;
                    return (
                        <Link
                            key={idx}
                            href={link.href}
                            prefetch={true}
                            className={`flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 no-underline ${active ? "text-primary" : "text-muted-foreground"}`}
                        >
                            {iconEl}
                            <span className="max-w-[4.25rem] truncate text-center leading-tight" style={{ fontSize: 11 }}>
                                {link.label}
                            </span>
                        </Link>
                    );
                })}
                <button
                    type="button"
                    onClick={() => void signOut({ callbackUrl: "/login" })}
                    className="flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 text-muted-foreground no-underline"
                >
                    <LogOut className="h-5 w-5 shrink-0" strokeWidth={1.75} />
                    <span className="text-center leading-tight" style={{ fontSize: 11 }}>
                        Log out
                    </span>
                </button>
            </nav>
        </>
    );
}
