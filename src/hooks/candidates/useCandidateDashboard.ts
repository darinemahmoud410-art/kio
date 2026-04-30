// hooks/candidates/useCandidateDashboard.ts
import { useEffect, useState, useCallback } from 'react';
import type {
    CandidateStats,
    ActiveSimulation,
    ApplicationHistoryItem,
    GitHubStatus,
} from '@/types/candidate';
import {
    getCandidateStats,
    getActiveSimulations,
    getApplicationHistory,
    getGitHubStatus,
    deleteMyApplication,
} from '@/lib/api/candidateService';
import { toast } from 'sonner';
import { ApiError } from '@/lib/api/apiClient';

export function useCandidateDashboard() {
    const [stats, setStats] = useState<CandidateStats | null>(null);
    const [githubStatus, setGithubStatus] = useState<GitHubStatus | null>(null);
    const [simulations, setSimulations] = useState<ActiveSimulation[] | null>(null);
    const [history, setHistory] = useState<ApplicationHistoryItem[] | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<Error | null>(null);

    const fetchData = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        const emptyStats = (): CandidateStats => ({
            activeSimulations: 0,
            applicationsSent: 0,
            profileStrength: 0,
            github_connected: false,
        });

        const [statsResult, githubResult, simResult, historyResult] = await Promise.allSettled([
            getCandidateStats(),
            getGitHubStatus(),
            getActiveSimulations(),
            getApplicationHistory(),
        ]);

        const statsData: CandidateStats | null =
            statsResult.status === 'fulfilled' ? statsResult.value : null;
        const githubData: GitHubStatus =
            githubResult.status === 'fulfilled' ? githubResult.value : { connected: false };

        const baseStats = statsData ?? emptyStats();
        const updatedStats: CandidateStats = {
            ...baseStats,
            github_connected: githubData.connected,
            profileStrength: baseStats.profileStrength,
        };

        setStats(updatedStats);
        setGithubStatus(githubData);
        setSimulations(simResult.status === 'fulfilled' ? simResult.value : []);
        setHistory(historyResult.status === 'fulfilled' ? historyResult.value : []);

        const allFailed =
            statsResult.status === 'rejected' &&
            simResult.status === 'rejected' &&
            historyResult.status === 'rejected';
        if (allFailed) {
            const first = statsResult.status === 'rejected' ? statsResult.reason : simResult.reason;
            setError(
                first instanceof Error
                    ? first
                    : new Error('Failed to fetch dashboard data'),
            );
        }

        setIsLoading(false);
    }, []);

    const deleteApplication = useCallback(async (applicationId: string) => {
        let snapshot: ApplicationHistoryItem[] | null = null;
        setHistory((h) => {
            snapshot = h;
            return (h ?? []).filter((a) => a.id !== applicationId);
        });

        try {
            await deleteMyApplication(applicationId);
            toast.success('Application removed successfully');
        } catch (err) {
            if (snapshot) setHistory(snapshot);
            const message =
                err instanceof ApiError
                    ? err.message
                    : err instanceof Error
                      ? err.message
                      : 'Failed to delete application';
            toast.error(message);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return {
        stats,
        githubStatus,
        simulations,
        history,
        isLoading,
        error,
        refetch: fetchData,
        refreshData: fetchData,
        deleteApplication,
        isGitHubConnected: githubStatus?.connected ?? false,
    };
}
