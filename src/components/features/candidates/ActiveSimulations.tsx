'use client';

import { useState } from 'react';
import { Clock, ExternalLink, Sparkles } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/layout/card';
import { Badge } from '@/components/ui/data-display/badge';
import { Button } from '@/components/ui/forms/button';
import { Input } from '@/components/ui/forms/input';
import type { ActiveSimulation } from '@/types/candidate';

interface ActiveSimulationsProps {
    simulations: ActiveSimulation[];
}
function RepoSubmitField({ applicationId }: { applicationId: string }) {
    const [url, setUrl] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [submittedUrl, setSubmittedUrl] = useState('');

    const handleSubmit = async () => {
        if (!url.trim()) return;
        try {
            await fetch(`/api/projects/my-applications/${applicationId}/`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ solution_repo_url: url }),
            });
            setSubmittedUrl(url);
            setSubmitted(true);
        } catch {
            // silent
        }
    };

    if (submitted) {
        return (
            <div className="flex items-center gap-2 mt-2">
                <Input value={submittedUrl} disabled className="text-sm bg-slate-50" />
                <Badge className="border-0 bg-emerald-500/20 text-emerald-600 shrink-0">Submitted</Badge>
            </div>
        );
    }

    return (
        <div className="flex items-center gap-2 mt-2">
            <Input
                placeholder="Paste your repo URL..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="text-sm"
            />
            <Button size="sm" onClick={handleSubmit} className="kio-btn-ai-primary text-white hover:text-white shrink-0">
                Submit
            </Button>
        </div>
    );
}
export function ActiveSimulations({ simulations }: ActiveSimulationsProps) {
    const getDeadlineColor = (index: number) => {
        // Color coding based on urgency (just for visual variety)
        if (index === 0) return 'text-red-600 bg-red-50';
        if (index === 1) return 'text-purple-600 bg-purple-50';
        return 'text-red-600 bg-red-50';
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Active Simulations</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {simulations.length === 0 ? (
                    <Card className="md:col-span-2 border-dashed border-slate-200 bg-slate-50/50 dark:bg-slate-900/30 dark:border-slate-700">
                        <CardContent className="flex flex-col items-center justify-center py-14 px-6 text-center">
                            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-300">
                                <Sparkles className="h-6 w-6" />
                            </div>
                            <p className="text-base font-medium text-gray-900 dark:text-gray-100">
                                No active simulations
                            </p>
                            <p className="mt-1 max-w-md text-sm text-muted-foreground">
                                When you apply to a project, in-progress work will show up here. Browse
                                available projects to get started.
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    simulations.map((simulation, index) => (
                        <Card
                            key={simulation.id}
                            className="border-l-4 border-l-purple-600 hover:shadow-lg transition-shadow"
                        >
                            <CardContent className="pt-6">
                                {/* Deadline Badge */}
                                <div className="mb-4">
                                    <Badge
                                        variant="secondary"
                                        className={`${getDeadlineColor(index)} font-medium`}
                                    >
                                        <Clock className="h-3 w-3 mr-1" />
                                        {simulation.timeRemaining ||
                                            `Deadline: ${simulation.deadline ? new Date(simulation.deadline).toLocaleDateString() : 'N/A'}`}
                                    </Badge>
                                </div>

                                {/* Title */}
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                    {simulation.title}
                                </h3>

                                {/* Description */}
                                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                                    {simulation.description}
                                </p>

                                {/* Starter Template */}
                                <Button
                                    className="w-full kio-btn-ai-primary kio-ai-btn-clean text-white hover:text-white mb-3"
                                    type="button"
                                    onClick={() => window.open(simulation.githubRepoUrl, '_blank')}
                                >
                                    Open GitHub Repo
                                    <ExternalLink className="ml-2 h-4 w-4" />
                                </Button>

                                {/* Repo submission — only after accepted */}
                                {simulation.status === 'ACCEPTED' && (
                                    simulation.solution_repo_url ? (
                                        <div className="flex items-center gap-2 mt-2">
                                            <Input value={simulation.solution_repo_url} disabled className="text-sm bg-slate-50" />
                                            <Badge className="border-0 bg-emerald-500/20 text-emerald-600 shrink-0">Submitted</Badge>
                                        </div>
                                    ) : (
                                        <RepoSubmitField applicationId={simulation.id} />
                                    )
                                )}
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
}
