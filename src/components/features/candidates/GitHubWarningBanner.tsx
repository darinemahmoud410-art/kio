'use client';

import { AlertCircle, Github } from 'lucide-react';
import { Button } from '@/components/ui/forms/button';

interface GitHubWarningBannerProps {
    onConnect: () => void;
}

export function GitHubWarningBanner({ onConnect }: GitHubWarningBannerProps) {
    return (
        <div className="flex items-start gap-4 rounded-lg border border-blue-200 bg-blue-50 p-4">
            <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
                <p className="text-sm text-blue-900 mb-3">
                    Connect GitHub so recruiters can validate your repositories and unlock the full strength score from your
                    profile API.
                </p>
                <Button
                    type="button"
                    onClick={onConnect}
                    className="kio-btn-ai-primary kio-ai-btn-clean text-white hover:text-white"
                    size="sm"
                >
                    <Github className="mr-2 h-4 w-4" />
                    Connect GitHub
                </Button>
            </div>
        </div>
    );
}
