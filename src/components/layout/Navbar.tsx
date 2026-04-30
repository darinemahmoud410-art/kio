"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/forms/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/layout/sheet";
import { IconMenu2 } from "@tabler/icons-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { KioLogoText } from "@/components/brand/KioLogoText";

const navLinks = [
    { id: "features", label: "Features", href: "/#features" },
    { id: "comparison", label: "Comparison", href: "/#comparison" },
    { id: "how-it-works", label: "How it Works", href: "/#how-it-works" },
    { id: "pricing", label: "Pricing", href: "/#pricing" },
    { id: "faq", label: "FAQ", href: "/#faq" },
    { id: "contact", label: "Contact", href: "/#contact" },
];

export function Navbar1() {
    const [open, setOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("");
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 16);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (pathname !== "/") return;

        const observerOptions = {
            root: null,
            rootMargin: "-40% 0px -40% 0px",
            threshold: 0,
        };

        const observerCallback = (entries: IntersectionObserverEntry[]) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        const sections = document.querySelectorAll("div[id], section[id]");
        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, [pathname]);

    const shellCn = cn(
        "sticky top-0 z-50 w-full px-3 sm:px-4 pt-4 pb-3 transition-colors duration-300",
        scrolled && "supports-[backdrop-filter]:bg-purple-950/[0.03]",
    );

    const pillCn = cn(
        "mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border px-4 py-2 shadow-lg shadow-purple-500/5 backdrop-blur-md transition-colors duration-300",
        "border-white/20 bg-white/70 dark:border-white/10 dark:bg-black/40",
        scrolled && "bg-white/[0.92] dark:bg-black/55",
    );

    return (
        <header className={shellCn}>
            <nav className={pillCn}>
                {/* Brand */}
                <Link
                    href="/"
                    prefetch={true}
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="flex shrink-0 items-center gap-2 no-underline hover:opacity-95"
                >
                    <Image src="/logo.svg" alt="" width={34} height={34} />
                    <KioLogoText className="text-lg sm:text-xl" />
                </Link>

                {/* Desktop links */}
                <div className="hidden lg:flex flex-1 items-center justify-center gap-1 px-2 min-w-0">
                    {navLinks.map((link) => {
                        const isActive = activeSection === link.id && pathname === "/";

                        return (
                            <Link
                                key={link.id}
                                href={link.href}
                                prefetch={true}
                                className={cn(
                                    "relative px-2.5 py-1.5 text-sm font-medium no-underline transition-colors",
                                    isActive ? "text-primary" : "text-muted-foreground hover:text-primary",
                                )}
                            >
                                {link.label}
                                {isActive && (
                                    <span
                                        aria-hidden
                                        className="absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_0_3px_rgb(124_58_237_/_0.15)]"
                                    />
                                )}
                            </Link>
                        );
                    })}
                </div>

                {/* CTAs + mobile */}
                <div className="flex shrink-0 items-center gap-2">
                    <Button variant="ghost" className="hidden md:inline-flex rounded-full px-4 text-gray-600 hover:bg-transparent hover:text-gray-900 dark:text-muted-foreground dark:hover:text-white" asChild>
                        <Link href="/login" prefetch={true}>
                            Login
                        </Link>
                    </Button>
                    <Button className="hidden md:inline-flex kio-btn-ai-primary kio-ai-btn-clean rounded-full px-6 text-white hover:text-white min-w-[114px]" asChild>
                        <Link href="/signup" prefetch={true}>
                            Sign Up
                        </Link>
                    </Button>

                    <Sheet open={open} onOpenChange={setOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="lg:hidden shrink-0">
                                <IconMenu2 className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-72 pt-10">
                            <div className="flex flex-col gap-1">
                                {navLinks.map((link) => {
                                    const isActive = activeSection === link.id && pathname === "/";

                                    return (
                                        <Link
                                            key={link.id}
                                            href={link.href}
                                            prefetch={true}
                                            onClick={() => setOpen(false)}
                                            className={cn(
                                                "rounded-lg px-3 py-2.5 text-sm no-underline hover:no-underline transition-colors flex items-center gap-2",
                                                isActive ? "font-medium text-primary" : "text-muted-foreground hover:text-primary hover:bg-purple-50/80 dark:hover:bg-neutral-900",
                                            )}
                                        >
                                            {isActive && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
                                            {!isActive && <span className="w-1.5 shrink-0" />}
                                            {link.label}
                                        </Link>
                                    );
                                })}
                                <Button variant="ghost" className="mt-3 w-full justify-center text-gray-600" asChild>
                                    <Link href="/login" prefetch={true}>Login</Link>
                                </Button>
                                <Button className="kio-btn-ai-primary kio-ai-btn-clean rounded-full text-white hover:text-white w-full min-h-10" asChild>
                                    <Link href="/signup" prefetch={true}>Sign Up</Link>
                                </Button>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </nav>
        </header>
    );
}
