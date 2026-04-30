"use client";

import { useEffect, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Suspense } from "react";

function SocialCallbackInner() {
    const searchParams = useSearchParams();
    const router = useRouter();
    // Guard against double-invocation in React Strict Mode
    const called = useRef(false);

    useEffect(() => {
        if (called.current) return;
        called.current = true;

        const access = searchParams.get("access");
        const refresh = searchParams.get("refresh");
        const userType = searchParams.get("user_type") ?? "";

        if (!access) {
            router.replace("/login?error=social_no_token");
            return;
        }

        (async () => {
            const result = await signIn("social", {
                accessToken: access,
                refreshToken: refresh ?? "",
                redirect: false,
            });

            if (!result || result.error) {
                router.replace("/login?error=social_auth_failed");
                return;
            }

            // Strip JWTs from the address bar / current history entry (tokens were only for hand-off).
            try {
                window.history.replaceState(null, "", "/auth/social-callback");
            } catch {
                /* ignore */
            }

            // Route to the correct dashboard based on role
            const destination =
                userType.toUpperCase() === "COMPANY"
                    ? "/company/dashboard"
                    : "/candidate/dashboard";

            router.replace(destination);
        })();
    }, [searchParams, router]);

    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-purple-950 border-t-transparent" />
            <p className="text-muted-foreground text-sm">Logging you in&hellip;</p>
        </div>
    );
}

export default function SocialCallbackPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-screen items-center justify-center">
                    <div className="h-12 w-12 animate-spin rounded-full border-4 border-purple-950 border-t-transparent" />
                </div>
            }
        >
            <SocialCallbackInner />
        </Suspense>
    );
}
