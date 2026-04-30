'use client';

import Link from 'next/link';
import { Clock, ChevronRight } from 'lucide-react';
import type { AvailableProject } from '@/types/candidate';
import { cn } from '@/lib/utils';
import { normalizeSkillList } from '@/lib/utils/projectSkills';

interface ProjectCardProps {
    project: AvailableProject;
}

const difficultyPillClass: Record<string, string> = {
    beginner: "bg-emerald-50 text-emerald-700 border-emerald-200",
    intermediate: "bg-blue-50 text-blue-700 border-blue-200",
    advanced: "bg-secondary text-secondary-foreground border-accent",
    Beginner: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Intermediate: "bg-blue-50 text-blue-700 border-blue-200",
    Advanced: "bg-secondary text-secondary-foreground border-accent",
    JUNIOR: "bg-emerald-50 text-emerald-700 border-emerald-200",
    MIDDLE: "bg-blue-50 text-blue-700 border-blue-200",
    SENIOR: "bg-secondary text-secondary-foreground border-accent",
};

const difficultyLabel: Record<string, string> = {
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
};

export function ProjectCard({ project }: ProjectCardProps) {
    const { id, title, company_name, role, difficulty_level, days_left, daysLeft, required_skills, requiredSkills } =
        project;

    const skills = normalizeSkillList(required_skills, requiredSkills);

    const deadline = days_left ?? daysLeft;
    const displayCompany = company_name?.trim() || 'Company';
    const companyInitials = (displayCompany?.slice(0, 2) || '—').toUpperCase();
    const safeTitle = title?.trim() || 'Untitled project';
    const projectHref = id != null && !Number.isNaN(Number(id)) ? `/candidate/projects/${id}` : '/candidate/projects';

    return (
        <Link href={projectHref} prefetch={true} className="block group">
            <div
                className="relative overflow-hidden rounded-xl border bg-card/70 backdrop-blur transition-shadow duration-200 shadow-sm group-hover:shadow-md"
            >
                <div className="px-6 pt-6 pb-4 flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-3 min-w-0">
                            <div
                                className="shrink-0 size-10 rounded-full flex items-center justify-center bg-primary text-primary-foreground"
                            >
                                <span className="text-xs font-medium">{companyInitials}</span>
                            </div>
                            <div className="flex flex-col min-w-0">
                                <p className="truncate text-sm font-medium text-foreground">{displayCompany}</p>
                                {role && <p className="text-xs text-muted-foreground">{role}</p>}
                            </div>
                        </div>

                        {difficulty_level && (
                            <div
                                className={cn(
                                    "shrink-0 flex items-center justify-center px-2 py-0.5 rounded-full border",
                                    difficultyPillClass[difficulty_level] ?? "bg-muted text-muted-foreground border-border",
                                )}
                            >
                                <span className="whitespace-nowrap text-[10px]">
                                    {difficultyLabel[difficulty_level?.toLowerCase()] ?? difficulty_level}
                                </span>
                            </div>
                        )}
                    </div>

                    <p className="text-sm leading-relaxed text-foreground">{safeTitle}</p>

                    <div className="flex flex-wrap gap-2">
                        {(skills?.slice(0, 3) ?? []).map((skill, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-center px-2 py-0.5 rounded-full border bg-secondary text-secondary-foreground"
                            >
                                <span className="whitespace-nowrap text-[10px]">{skill}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mx-6 h-px bg-border" />

                <div className="px-6 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        <span className="text-[11px] text-muted-foreground">
                            {deadline != null ? `${deadline} days left` : 'Open'}
                        </span>
                    </div>
                    <div className="flex items-center gap-1">
                        <span className="text-[11px] text-primary">Details</span>
                        <ChevronRight className="h-3.5 w-3.5 text-primary" />
                    </div>
                </div>
            </div>
        </Link>
    );
}