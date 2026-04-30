"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Briefcase, FolderOpen, LayoutDashboard, Search, Users } from "lucide-react";
import { Input } from "@/components/ui/forms/input";
import { Button } from "@/components/ui/forms/button";
import { NotificationBell } from "@/components/features/dashboard/NotificationBell";
import { cn } from "@/lib/utils";
import { searchCompany, type CompanySearchResult } from "@/lib/api/companyService";

interface SearchResult {
    id: string;
    label: string;
    sub?: string;
    href: string;
}

function ResultSection({
    title,
    results,
    icon: Icon,
    onItemClick,
}: {
    title: string;
    results: SearchResult[];
    icon: React.ElementType;
    onItemClick: (href: string) => void;
}) {
    if (results.length === 0) return null;
    return (
        <section>
            <p className="px-4 pt-3 pb-1 text-[10px] font-semibold uppercase tracking-widest text-slate-400">{title}</p>
            {results.map((r) => (
                <button
                    key={r.id}
                    type="button"
                    onClick={() => onItemClick(r.href)}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-purple-50 dark:hover:bg-slate-800"
                >
                    <Icon className="size-4 shrink-0 text-purple-500" />
                    <div className="min-w-0">
                        <p className="truncate text-sm leading-snug text-slate-800 dark:text-slate-100">{r.label}</p>
                        {r.sub && <p className="truncate text-xs text-slate-400">{r.sub}</p>}
                    </div>
                </button>
            ))}
        </section>
    );
}

function mapHits(rows: CompanySearchResult[]): SearchResult[] {
    return rows.map((r) => ({
        id: r.id,
        label: r.label,
        sub: r.sub,
        href: r.href,
    }));
}

export function TopHeader() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const urlQuery = searchParams.get("q") ?? "";
    const [query, setQuery] = useState(urlQuery);
    const [debouncedQuery, setDebounced] = useState(urlQuery);
    const [isOpen, setIsOpen] = useState(urlQuery.length >= 1);
    const containerRef = useRef<HTMLDivElement>(null);

    const [campaigns, setCampaigns] = useState<SearchResult[]>([]);
    const [applicants, setApplicants] = useState<SearchResult[]>([]);
    const [projects, setProjects] = useState<SearchResult[]>([]);
    const [searchLoading, setSearchLoading] = useState(false);

    useEffect(() => {
        const t = setTimeout(() => setDebounced(query.trim()), 300);
        return () => clearTimeout(t);
    }, [query]);

    useEffect(() => {
        setIsOpen(debouncedQuery.length >= 1);
    }, [debouncedQuery]);

    useEffect(() => {
        if (debouncedQuery.length < 1) {
            setCampaigns([]);
            setApplicants([]);
            setProjects([]);
            return;
        }
        let cancelled = false;
        setSearchLoading(true);
        void (async () => {
            try {
                const res = await searchCompany(debouncedQuery);
                if (cancelled) return;
                setCampaigns(mapHits(res.campaigns ?? []));
                setApplicants(mapHits(res.applicants ?? []));
                setProjects(mapHits(res.projects ?? []));
            } catch {
                if (!cancelled) {
                    setCampaigns([]);
                    setApplicants([]);
                    setProjects([]);
                }
            } finally {
                if (!cancelled) setSearchLoading(false);
            }
        })();
        return () => {
            cancelled = true;
        };
    }, [debouncedQuery]);

    useEffect(() => {
        const onMouseDown = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) setIsOpen(false);
        };
        document.addEventListener("mousedown", onMouseDown);
        return () => document.removeEventListener("mousedown", onMouseDown);
    }, []);

    const hasResults = campaigns.length + applicants.length + projects.length > 0;

    const handleItemClick = (href: string) => {
        setIsOpen(false);
        setQuery("");
        setDebounced("");
        router.push(href);
    };

    const submitSearch = () => {
        const trimmed = query.trim();
        if (!trimmed) return;
        setDebounced(trimmed);
        setIsOpen(true);
        const params = new URLSearchParams(searchParams.toString());
        params.set("q", trimmed);
        router.push(`?${params.toString()}`, { scroll: false });
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") submitSearch();
        if (e.key === "Escape") {
            setIsOpen(false);
            setQuery("");
            setDebounced("");
        }
    };

    return (
        <header className="flex w-full flex-col gap-4 pb-4 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-4">
            <div className="flex min-w-0 items-center gap-4">
                <h1 className="flex items-center gap-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-900/30">
                        <LayoutDashboard className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    Dashboard
                </h1>
            </div>

            <div className="flex w-full flex-col gap-3 md:flex-1 md:max-w-none md:flex-row md:items-center md:justify-end">
                <div className="flex items-center gap-2">
                <div className="relative w-full md:w-auto md:min-w-0">
                    <div ref={containerRef} className="relative md:inline-block md:max-w-full">
                        <Input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={handleKeyDown}
                            onFocus={() => debouncedQuery && setIsOpen(true)}
                            placeholder="Search campaigns, applicants, projects…"
                            className="h-11 w-full rounded-lg border bg-white px-3 text-slate-900 shadow-sm dark:bg-slate-900/50 dark:text-white md:h-9 md:w-56"
                        />

                        {isOpen && (
                            <div
                                role="listbox"
                                aria-label="Search results"
                                className={cn(
                                    "absolute left-0 top-[calc(100%+6px)] z-[9999] max-h-80 min-h-[2rem] w-full overflow-hidden overflow-y-auto rounded-xl border border-slate-200 bg-white pb-2 shadow-xl dark:border-slate-700 dark:bg-neutral-900 md:z-[9999] md:w-56 md:min-w-[14rem]",
                                )}
                            >
                                {searchLoading ? (
                                    <div className="py-8 text-center text-sm text-slate-400">Searching…</div>
                                ) : hasResults ? (
                                    <>
                                        <ResultSection title="Campaigns" results={campaigns} icon={Briefcase} onItemClick={handleItemClick} />
                                        <ResultSection title="Applicants" results={applicants} icon={Users} onItemClick={handleItemClick} />
                                        <ResultSection title="Projects" results={projects} icon={FolderOpen} onItemClick={handleItemClick} />
                                    </>
                                ) : (
                                    <div className="flex flex-col items-center justify-center gap-1 py-8">
                                        <Search className="size-7 text-slate-200 dark:text-slate-700" />
                                        <p className="text-sm text-slate-400">No results for &ldquo;{debouncedQuery}&rdquo;</p>
                                    </div>
                                )}
                            </div>
                        )}
                   </div>
                </div>
                    <Button
                        type="button"
                        size="icon"
                        variant="outline"
                        className="size-11 shrink-0 rounded-lg md:size-9"
                        aria-label="Submit search"
                        onClick={submitSearch}
                    >
                        <Search className="h-4 w-4" />
                    </Button>
                    <NotificationBell className="shrink-0 md:ml-1" />
                </div>
            </div>
        </header>
    );
}
