"use client";

import { useState, useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import confetti from "canvas-confetti";
import { useProject } from "@/lib/contexts/ProjectContext";
import { apiFetch, ApiError } from "@/lib/api/apiClient";
import type { Applicant } from "@/types/common";

type EvalApi = {
    applicationId: number;
    name: string;
    email: string;
    aiScore: number;
    status: string;
    radarData: { subject: string; A: number; fullMark: number }[];
    insights: { strengths: string[]; improvements: string[] };
    ai_summary: string;
    risk: {
        isSafe: boolean;
        trustScore: number;
        logs: { id: number; action: string; time: string; isWarning: boolean }[];
    };
    commits: { id: string; message: string; time: string }[];
    role: string;
};

function mapStatus(st: string): Applicant["status"] {
    const u = st.toUpperCase();
    if (u === "PASSED" || u === "HIRED") return "Passed";
    if (u === "NOT_SELECTED" || u === "CANCELLED") return "Failed";
    if (u === "FLAGGED") return "Flagged";
    return "In Review";
}

export function useCandidateEvaluation() {
    const params = useParams();
    const { projects, updateCandidateStatus } = useProject();

    const candidateId = params.id as string;

    type ApplicantRow = {
        id: string;
        candidateUserId?: string;
        name?: string;
        email?: string;
        status?: string;
        aiScore?: number | null;
        submissionDate?: string;
        cvUrl?: string;
    };

    const candidateFromProjects = useMemo(() => {
        let foundApplicant: ApplicantRow | null = null;
        for (const project of projects) {
            if (project.applicantsList) {
                const found = project.applicantsList.find(
                    (a) =>
                        a.id === candidateId ||
                        (a as ApplicantRow).candidateUserId === candidateId,
                );
                if (found) {
                    foundApplicant = found as ApplicantRow;
                    break;
                }
            }
        }
        return foundApplicant;
    }, [projects, candidateId]);

    const [remote, setRemote] = useState<EvalApi | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;
        (async () => {
            setLoading(true);
            setRemote(null);
            try {
                // /company/candidates/[id] means ProjectApplication id when opened from a project; talent pool uses candidate user id.
                // 1) Prefer application by primary key (avoids 404 from company/candidate-evaluation with app id as user_id).
                // 2) If not found, treat id as user id (talent-pool / deep links).
                let raw: EvalApi;
                try {
                    raw = await apiFetch<EvalApi>(
                        `/api/projects/applications/${candidateId}/evaluation/`,
                    );
                } catch (e) {
                    // URL id is often the candidate's User PK (Global Candidates), not ProjectApplication PK.
                    // A numeric collision returns 404 or 403 (another company's application); resolve by user id.
                    if (e instanceof ApiError && (e.status === 404 || e.status === 403)) {
                        raw = await apiFetch<EvalApi>(
                            `/api/projects/company/candidate-evaluation/${candidateId}/`,
                        );
                    } else {
                        throw e;
                    }
                }
                if (!cancelled) setRemote(raw);
            } catch {
                if (!cancelled) {
                    setRemote(null);
                    toast.error("Could not load evaluation data.");
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        })();
        return () => {
            cancelled = true;
        };
    }, [candidateId]);

    const candidate: Applicant | null = useMemo(() => {
        if (!remote) return null;
        return {
            id: candidateId,
            name: remote.name,
            email: remote.email,
            role: remote.role,
            status: mapStatus(remote.status),
            submissionDate: new Date().toISOString(),
            aiScore: remote.aiScore,
            radarData: remote.radarData,
            risk: remote.risk as Applicant["risk"],
            insights: remote.insights,
            commits: remote.commits?.length ? remote.commits : [],
            cvUrl: undefined,
        };
    }, [remote, candidateId]);

    const [localStatus, setLocalStatus] = useState<string | undefined>(undefined);

    useEffect(() => {
        if (candidate) setLocalStatus(candidate.status);
    }, [candidate]);

    const handleAdvance = () => {
        if (!candidate || !candidateFromProjects) {
            toast.info("Open this candidate from a project applicant list to change application status.");
            return;
        }
        if (localStatus === "Passed") return;
        setLocalStatus("Passed");
        try {
            updateCandidateStatus(candidateFromProjects.id, "Passed");
        } catch {
            /* context update best-effort */
        }
        confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
        toast.success(`${candidate.name} has been advanced to 'Passed'!`);
    };

    const handleReject = () => {
        if (!candidate || !candidateFromProjects) {
            toast.info("Open this candidate from a project applicant list to change application status.");
            return;
        }
        if (localStatus === "Failed") return;
        if (window.confirm(`Are you sure you want to reject ${candidate.name}?`)) {
            setLocalStatus("Failed");
            try {
                updateCandidateStatus(candidateFromProjects.id, "Failed");
            } catch {
                /* context update best-effort */
            }
            toast.error(`${candidate.name} has been rejected.`);
        }
    };

    const handleDownloadCV = () => {
        if (!candidate) return;
        if (!candidate.cvUrl) {
            toast.info("No CV on file for this candidate.");
            return;
        }
        toast.info(`Downloading CV for ${candidate.name}...`);
        try {
            const link = document.createElement("a");
            link.href = candidate.cvUrl;
            link.setAttribute("download", `${candidate.name.replace(/\s+/g, "_")}_CV.pdf`);
            link.setAttribute("target", "_blank");
            link.style.display = "none";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch {
            toast.error("Error: Could not start download.");
        }
    };

    return {
        candidate: loading ? null : candidate,
        loading,
        localStatus,
        handleAdvance,
        handleReject,
        handleDownloadCV,
    };
}
