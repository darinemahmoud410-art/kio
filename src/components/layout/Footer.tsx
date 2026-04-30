import React from "react";
import Link from "next/link";
import { IconBrandFacebook, IconBrandInstagram, IconBrandTwitter, IconBrandGithub, IconBrandDribbble } from "@tabler/icons-react";
import { KioLogoText } from "@/components/brand/KioLogoText";

const KIOLogo = () => <img src="/logo.svg" alt="" className="w-8 h-8" />;

const navLinks = [
    {
        title: "Product",
        links: [
            { id: "features", label: "Features", href: "/#features" },
            { id: "comparison", label: "Comparison", href: "/#comparison" },
            { id: "how-it-works", label: "How it Works", href: "/#how-it-works" },
            { id: "pricing", label: "Pricing", href: "/#pricing" },
            { id: "faq", label: "FAQ", href: "/#faq" },
        ],
    },
    {
        title: "Company",
        links: [
            { id: "about", label: "About KIO", href: "/about" },
            { id: "blog", label: "Blog", href: "/blog" },
            { id: "careers", label: "Careers", href: "/careers" },
            { id: "contact", label: "Contact", href: "/#contact" },
        ],
    },
    {
        title: "Legal",
        links: [
            { id: "privacy-policy", label: "Privacy Policy", href: "/privacy-policy" },
            { id: "terms-and-conditions", label: "Terms & Conditions", href: "/terms-and-conditions" },
            { id: "cookie-policy", label: "Cookie Policy", href: "/cookie-policy" },
            { id: "security", label: "Security", href: "/security" },
        ],
    },
];

export default function Footer() {
    return (
        <footer className="relative overflow-hidden bg-gray-50 text-[#6C2BD9] px-8 lg:px-10 pt-14 pb-8 border-t border-[#ede9fe]">
            <div className="pointer-events-none absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(108,43,217,0.15)_0%,transparent_70%)] opacity-80" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(108,43,217,0.08)_0%,transparent_70%)]" />

            <div className="pointer-events-none select-none absolute bottom-[-20px] left-1/2 -translate-x-1/2 text-[130px] font-black tracking-[-4px] text-white/[0.025] whitespace-nowrap">
                KIO
            </div>

            <div className="relative z-10 mx-auto max-w-7xl">
                <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1fr]">
                    <div>
                        <Link href="/" className="mb-4 flex items-center gap-3 no-underline">
                            <KIOLogo />
                            <KioLogoText className="text-2xl" />
                        </Link>
                        <p className="mb-6 max-w-[220px] text-sm leading-relaxed text-muted-foreground">
                            Hire smarter. Evaluate candidates based on real performance, not just resumes.
                        </p>

                        <div className="mt-6 flex space-x-6 justify-start">
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors no-underline">
                                <IconBrandFacebook className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors no-underline">
                                <IconBrandInstagram className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors no-underline">
                                <IconBrandTwitter className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors no-underline">
                                <IconBrandGithub className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors no-underline">
                                <IconBrandDribbble className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                    {navLinks.map(({ title, links }) => (
                        <div key={title}>
                            <h2 className="mb-5 text-[11px] font-semibold uppercase tracking-[1.5px] text-[#111827]">{title}</h2>
                            <ul className="space-y-3">
                                {links.map(({ id, label, href }) => (
                                    <li key={id}>
                                        <Link href={href} className="text-sm text-muted-foreground hover:text-primary transition-colors no-underline duration-200 inline-flex items-center gap-1 flex-wrap">
                                            {id === "about" ? (
                                                <>
                                                    About <KioLogoText className="text-sm" />
                                                </>
                                            ) : (
                                                label
                                            )}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <hr className="my-10 border-white/[0.07]" />

                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                    <span className="inline-flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
                        <span>© {new Date().getFullYear()}</span>
                        <Link href="/" className="inline-flex items-center gap-0.5 no-underline hover:opacity-90">
                            <KioLogoText className="text-xs sm:text-sm" />
                            <span className="text-[10px] leading-none text-muted-foreground align-super">™</span>
                        </Link>
                        <span>. All Rights Reserved.</span>
                    </span>

                    <div className="flex items-center gap-2">
                        <span className="rounded-full border border-[#6e5bdc]/35 bg-[#6e5bdc]/08 px-2.5 py-1 text-[11px] text-muted-foreground">
                            AI-Powered Hiring
                        </span>
                        <span className="rounded-full border border-[#6e5bdc]/35 bg-[#6e5bdc]/08 px-2.5 py-1 text-[11px] text-muted-foreground">
                            v1.0
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
