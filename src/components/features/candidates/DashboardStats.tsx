'use client';

import { Activity, Send, TrendingUp, Github, Check, ExternalLink } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/layout/card';
import { Badge } from '@/components/ui/data-display/badge';
import { Button } from '@/components/ui/forms/button';
import type { CandidateStats, GitHubStatus } from '@/types/candidate';

interface DashboardStatsProps {
    stats: CandidateStats;
    githubStatus: GitHubStatus | null;
    onConnectGitHub: () => void;
}

function ProfileStrengthRing({ value }: { value: number }) {
    const v = Math.min(100, Math.max(0, Math.round(value)));
    const r = 34;
    const c = 2 * Math.PI * r;
    const dash = (v / 100) * c;

    return (
        <div className="relative h-[92px] w-[92px] shrink-0">
            <svg className="h-full w-full -rotate-90" viewBox="0 0 80 80" aria-hidden>
                <circle
                    cx="40"
                    cy="40"
                    r={r}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="7"
                    className="text-purple-200"
                />
                <circle
                    cx="40"
                    cy="40"
                    r={r}
                    fill="none"
                    strokeWidth="7"
                    strokeLinecap="round"
                    stroke="url(#profileRingGrad)"
                    strokeDasharray={`${dash} ${c}`}
                    className="transition-all duration-500 ease-out"
                />
                <defs>
                    <linearGradient id="profileRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgb(107 33 168)" />
                        <stop offset="50%" stopColor="rgb(124 58 237)" />
                        <stop offset="100%" stopColor="#d97706" />
                    </linearGradient>
                </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-bold text-gray-900 leading-none">{v}%</span>
            </div>
        </div>
    );
}

export function DashboardStats({ stats, githubStatus, onConnectGitHub }: DashboardStatsProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-purple-100 bg-gradient-to-br from-purple-50 to-white">
                <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
                            <Activity className="h-6 w-6 text-purple-600" />
                        </div>
                        <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                            Active
                        </Badge>
                    </div>
                    <div>
                        <p className="text-3xl font-bold text-gray-900 mb-1">{stats.activeSimulations}</p>
                        <p className="text-sm text-gray-600">Active Simulations</p>
                    </div>
                </CardContent>
            </Card>

            <Card className="border-purple-100 bg-gradient-to-br from-purple-50 to-white">
                <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
                            <Send className="h-6 w-6 text-purple-600" />
                        </div>
                        <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                            Total
                        </Badge>
                    </div>
                    <div>
                        <p className="text-3xl font-bold text-gray-900 mb-1">{stats.applicationsSent}</p>
                        <p className="text-sm text-gray-600">Applications Sent</p>
                    </div>
                </CardContent>
            </Card>

            <Card className="border-purple-100 bg-gradient-to-br from-purple-50 to-white">
                <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                        <ProfileStrengthRing value={stats.profileStrength} />
                        <div className="flex-1 min-w-0 pt-1">
                            <div className="flex items-center justify-between gap-2 mb-2">
                                <p className="text-sm font-medium text-gray-700">Profile Strength</p>
                                <Badge
                                    variant="secondary"
                                    className={
                                        stats.profileStrength >= 80
                                            ? 'bg-green-100 text-green-700'
                                            : stats.profileStrength >= 50
                                              ? 'bg-yellow-100 text-yellow-700'
                                              : 'bg-red-100 text-red-700'
                                    }
                                >
                                    {stats.profileStrength >= 80
                                        ? 'Strong'
                                        : stats.profileStrength >= 50
                                          ? 'Medium'
                                          : 'Weak'}
                                </Badge>
                            </div>
                            <p className="text-xs text-gray-500">
                                Same score as your profile completion — driven by your profile API.
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card className="border-purple-600 bg-gradient-to-br from-purple-600 to-purple-700">
                <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center">
                            <Github className="h-6 w-6 text-white" />
                        </div>
                        {githubStatus?.connected ? (
                            <Badge className="border-0 bg-emerald-400/30 text-white hover:bg-emerald-400/35">
                                <Check className="h-3.5 w-3.5 mr-1" strokeWidth={2.5} />
                                Connected
                            </Badge>
                        ) : (
                            <Badge variant="secondary" className="bg-white/20 text-white">
                                Not Connected
                            </Badge>
                        )}
                    </div>
                    {githubStatus?.connected ? (
                        <div>
                            <p className="text-2xl font-bold text-white mb-1">GitHub</p>
                            <p className="text-sm text-purple-100 mb-2">@{githubStatus.username}</p>
                            <a
                                href={`https://github.com/${githubStatus.username}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs text-white/90 hover:text-white flex items-center gap-1"
                            >
                                View Profile
                                <ExternalLink className="h-3 w-3" />
                            </a>
                        </div>
                    ) : (
                        <div>
                            <p className="text-2xl font-bold text-white mb-2">GitHub</p>
                            <Button
                                onClick={onConnectGitHub}
                                size="sm"
                                type="button"
                                className="kio-btn-ai-primary kio-ai-btn-clean text-white hover:text-white w-full border-0 rounded-lg"
                            >
                                Connect
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
