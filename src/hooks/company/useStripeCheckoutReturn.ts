"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { useCompany } from "@/lib/contexts/CompanyContext";
import type { BillingPlan, PaymentMethod } from "@/types";
import { PRICING_TIERS } from "@/lib/constants/company/pricing-tiers";

function normalizeBrand(raw: string): PaymentMethod["brand"] {
    const b = (raw || "visa").toLowerCase();
    if (b.includes("master")) return "mastercard";
    if (b.includes("amex")) return "amex";
    if (b.includes("discover")) return "discover";
    return "visa";
}

function cardToPaymentMethods(
    pm: { id?: string; brand?: string; last4?: string; exp_month?: number; exp_year?: number } | null | undefined,
): PaymentMethod[] {
    if (!pm?.id) return [];
    const mm = String(pm.exp_month ?? 0).padStart(2, "0");
    const yy = String(pm.exp_year ?? 0).slice(-2);
    return [
        {
            id: pm.id,
            last4: pm.last4 || "0000",
            brand: normalizeBrand(String(pm.brand ?? "visa")),
            expiry: `${mm}/${yy}`,
            isDefault: true,
            holderName: "",
        },
    ];
}

function planFromPayload(planName: string, priceMonthly?: number): BillingPlan {
    const tier = PRICING_TIERS.find((t) => t.name === planName);
    return {
        name: planName,
        price: priceMonthly ?? tier?.price ?? 0,
        cycle: "monthly",
        features: tier ? [...tier.features] : [],
        nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        isPopular: tier && "popular" in tier ? Boolean((tier as { popular?: boolean }).popular) : undefined,
    };
}

export function useStripeCheckoutReturn(initialSessionId: string | null) {
    const router = useRouter();
    const { setCompanyData } = useCompany();
    const { update } = useSession();

    useEffect(() => {
        if (!initialSessionId) return;

        const okKey = `kio.stripe.verify.ok.${initialSessionId}`;
        const errKey = `kio.stripe.verify.err.${initialSessionId}`;
        if (typeof sessionStorage !== "undefined") {
            if (sessionStorage.getItem(okKey)) return;
            if (sessionStorage.getItem(errKey)) return;
        }

        const run = async () => {
            let res = await fetch(`/api/stripe/verify-session/?session_id=${encodeURIComponent(initialSessionId)}`, {
                cache: "no-store",
            });
            if (res.status === 400) {
                res = await fetch(`/api/stripe/verify-session/${encodeURIComponent(initialSessionId)}/`, {
                    cache: "no-store",
                });
            }
            const body = await res.json().catch(() => ({}));

            if (res.ok) {
                const planName = String(body.plan ?? "Starter");
                const plan = planFromPayload(planName, body.price_monthly);
                const pms = cardToPaymentMethods(body.payment_method);
                setCompanyData((prev) => ({
                    ...prev,
                    billing: {
                        ...prev.billing,
                        currentPlan: plan,
                        hasActiveSubscription: true,
                    },
                    paymentMethods: pms.length ? pms : prev.paymentMethods,
                }));
                const pr = await fetch("/api/users/profile/", { cache: "no-store" });
                if (pr.ok) {
                    const json = await pr.json();
                    const cp = json.company_profile ?? json.profile_data;
                    if (cp) await update({ company_profile: cp });
                }
                toast.success("Subscription updated successfully!");
                if (typeof sessionStorage !== "undefined") sessionStorage.setItem(okKey, "1");
                router.replace("/company/profile?tab=billing");
                return;
            }

            if (typeof sessionStorage !== "undefined") sessionStorage.setItem(errKey, "1");
            toast.error(typeof body.detail === "string" ? body.detail : "Payment verification failed");
        };

        void run();
    }, [initialSessionId, router, setCompanyData, update]);

    useEffect(() => {
        const run = async () => {
            const res = await fetch("/api/stripe/subscription/", { cache: "no-store" });
            if (!res.ok) return;
            const data = await res.json().catch(() => ({}));

            const subStatus = (data.subscription_status as string | undefined) ?? (data.has_subscription ? "active" : "inactive");
            const pms = cardToPaymentMethods(data.payment_method);

            if (subStatus === "active" && data.plan_name) {
                const plan = planFromPayload(String(data.plan_name), data.price_monthly);
                setCompanyData((prev) => ({
                    ...prev,
                    billing: {
                        ...prev.billing,
                        currentPlan: plan,
                        hasActiveSubscription: true,
                    },
                    paymentMethods: pms.length ? pms : prev.paymentMethods,
                }));
            } else {
                setCompanyData((prev) => ({
                    ...prev,
                    billing: { ...prev.billing, hasActiveSubscription: false },
                    paymentMethods: pms.length ? pms : prev.paymentMethods,
                }));
            }

            const pr = await fetch("/api/users/profile/", { cache: "no-store" });
            if (pr.ok) {
                const json = await pr.json();
                const cp = json.company_profile ?? json.profile_data;
                if (cp) await update({ company_profile: cp });
            }
        };

        void run();
    }, [setCompanyData, update]);
}
