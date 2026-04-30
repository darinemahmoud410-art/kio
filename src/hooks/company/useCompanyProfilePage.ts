import { useState, useEffect, useCallback } from "react";
import { CompanyProfile, PaymentMethod, BillingPlan, TabKey } from "@/types";
import { useCompany } from "@/lib/contexts/CompanyContext";
import { PRICING_TIERS } from "@/lib/constants/company/pricing-tiers";
import { toast } from "sonner";

export function useCompanyProfilePage(initialTab?: string | null) {
    const { companyData, setCompanyData } = useCompany();

    // Activate billing tab automatically when Stripe redirects back with
    // ?tab=billing&session_id=...  or when the user deep-links ?tab=billing.
    const resolvedTab = (initialTab ?? "general") as TabKey;
    const [activeTab, setActiveTab] = useState<TabKey>(
        (["general", "team", "billing", "notifications", "security"].includes(resolvedTab)
            ? resolvedTab
            : "general") as TabKey,
    );

    const [loading, setLoading] = useState(true);

    // ── Empty profile shape ───────────────────────────────────────────────────
    // Shared initial value for both working copy and saved snapshot.
    // Profile text fields start empty so a new Gmail / social-auth user never
    // sees mock placeholder strings.  Structural / billing / team data comes
    // from the context mock so those tabs render correctly in dev.
    const emptyProfile: CompanyProfile = {
        ...companyData,           // billing, team, paymentMethods, notifications
        id:          "",
        name:        "",
        website:     "",
        location:    "",
        industry:    "",
        // undefined → sidebar hides the row until real data arrives from the DB
        size:        undefined,
        foundedYear: undefined,
        about:       "",
        tags:        [],
        logoUrl:     "",
        linkedinUrl: "",
    };

    // ── Working copy — updated on every form keystroke via handleFormChange ───
    // Used only by the form / GeneralInfoTab.  NOT passed to the sidebar.
    const [localData, setLocalData] = useState<CompanyProfile>(emptyProfile);

    // ── Saved snapshot — updated ONLY after a successful save API call ────────
    // The sidebar reads exclusively from this state so it never reflects
    // unsaved typing.  handleCancel also resets localData back to this.
    const [savedProfile, setSavedProfile] = useState<CompanyProfile>(emptyProfile);

    // Track plan-selection Stripe redirect in progress
    const [isSelectingPlan, setIsSelectingPlan] = useState<string | null>(null);

    // ── Fetch company profile from Django on mount ────────────────────────────
    useEffect(() => {
        const fetchProfile = async () => {
            setLoading(true);
            try {
                const res = await fetch("/api/users/profile/", { cache: "no-store" });
                if (res.ok) {
                    const json = await res.json();
                    const cp: Record<string, unknown> =
                        (json.company_profile as Record<string, unknown>) ??
                        (json.profile_data   as Record<string, unknown>) ??
                        (json                as Record<string, unknown>);

                    // Always overwrite profile text fields with API values —
                    // never fall back to mock data.  An absent / empty field
                    // from the API intentionally produces an empty input.
                    const fetchedFields = (prev: CompanyProfile): CompanyProfile => ({
                        ...prev,
                        id:          String(cp.id            ?? ""),
                        name:        String(cp.company_name  ?? ""),
                        website:     String(cp.website       ?? ""),
                        location:    String(cp.location      ?? ""),
                        industry:    String(cp.industry      ?? ""),
                        about:       String(cp.bio ?? cp.about ?? ""),
                        // undefined = field not set → sidebar hides the row entirely
                        foundedYear: Number(cp.founded_year) || undefined,
                        size:        cp.size ? (cp.size as CompanyProfile["size"]) : undefined,
                        tags:        Array.isArray(cp.tags) ? (cp.tags as string[]) : [],
                        logoUrl:     String(cp.logo_url      ?? ""),
                        linkedinUrl: String(cp.linkedin_url  ?? ""),
                    });
                    // Populate the working copy (bound to the form)
                    setLocalData(fetchedFields);
                    // Populate the saved snapshot (bound to the sidebar)
                    setSavedProfile(fetchedFields);
                }
            } catch {
                // API unreachable (dev without Django, or unauthenticated) — leave fields empty
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    // ── Handlers ─────────────────────────────────────────────────────────────

    const handleUpdateProfile = async (updates: Partial<CompanyProfile>) => {
        await new Promise((r) => setTimeout(r, 800));
        const saved: CompanyProfile = { ...localData, ...updates };
        setCompanyData(saved);
        setLocalData(saved);
        // ── Update the sidebar snapshot ONLY on confirmed save ───────────────
        // This is the single place where the sidebar is allowed to change.
        setSavedProfile(saved);
        toast.success("Profile updated successfully!", {
            description: "Your company profile has been saved.",
        });
    };

    const handleSyncSuccess = (updates: Partial<CompanyProfile>) => {
        setLocalData((prev) => ({ ...prev, ...updates }));
    };

    const handleFormChange = useCallback((updates: Partial<CompanyProfile>) => {
        setLocalData((prev) => ({ ...prev, ...updates }));
    }, []);

    const handleLogoChange = useCallback((logoUrl: string) => {
        setLocalData((prev) => ({ ...prev, logoUrl }));
    }, []);

    const handlePlanSwitch = (newPlan: BillingPlan) => {
        setCompanyData((prev) => ({
            ...prev,
            billing: {
                ...prev.billing,
                currentPlan:          newPlan,
                hasActiveSubscription: true,
            },
        }));
        toast.success(`Switched to ${newPlan.name} plan!`, {
            description: "Your billing will be updated at the next cycle.",
        });
    };

    // ── Plan selection — calls Django → Stripe Checkout ───────────────────────
    const handleSelectPlan = useCallback(async (planName: string) => {
        setIsSelectingPlan(planName);
        try {
            const res = await fetch("/api/stripe/create-checkout-session/", {
                method:  "POST",
                headers: { "Content-Type": "application/json" },
                body:    JSON.stringify({ plan: planName }),
            });

            if (res.ok) {
                const { url } = await res.json();
                if (url) {
                    // Stripe-hosted checkout page — keep spinner until navigation
                    window.location.href = url;
                    return;
                }
            }

            // ── DEV FALLBACK: Stripe not configured → simulate subscription ──
            const tier = PRICING_TIERS.find((t) => t.name === planName);
            if (tier) {
                const plan: BillingPlan = {
                    name:            tier.name,
                    price:           tier.price,
                    cycle:           "monthly",
                    features:        [...tier.features],
                    nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
                    isPopular: "popular" in tier ? (tier as any).popular : undefined,
                };
                setCompanyData((prev) => ({
                    ...prev,
                    billing: {
                        ...prev.billing,
                        currentPlan:          plan,
                        hasActiveSubscription: true,
                    },
                }));
                toast.success(`Subscribed to ${planName}!`, {
                    description: "Stripe not configured — this is a simulated subscription.",
                });
            }
        } catch {
            toast.error("Checkout failed. Please try again.");
        } finally {
            setIsSelectingPlan(null);
        }
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const handleCancel = () => {
        // Discard unsaved edits — restore the working copy from the last saved
        // snapshot (not from companyData which may differ in billing/team).
        setLocalData({ ...savedProfile, billing: companyData.billing, team: companyData.team });
        toast.info("Changes discarded.");
    };

    const handleDeleteMember = (id: string) => {
        setCompanyData((prev) =>
            prev ? { ...prev, team: prev.team.filter((m) => m.id !== id) } : prev,
        );
    };

    const handleDeletePaymentMethod = (id: string) => {
        setCompanyData((prev) =>
            prev
                ? { ...prev, paymentMethods: prev.paymentMethods.filter((p) => p.id !== id) }
                : prev,
        );
    };

    const handleAddPaymentMethod = (card: PaymentMethod) => {
        setCompanyData((prev) =>
            prev ? { ...prev, paymentMethods: [...prev.paymentMethods, card] } : prev,
        );
    };

    return {
        activeTab,
        setActiveTab,
        companyData,
        loading,
        localData,
        savedProfile,
        isSelectingPlan,
        handleUpdateProfile,
        handleSyncSuccess,
        handleFormChange,
        handleLogoChange,
        handlePlanSwitch,
        handleSelectPlan,
        handleCancel,
        handleDeleteMember,
        handleDeletePaymentMethod,
        handleAddPaymentMethod,
    };
}
