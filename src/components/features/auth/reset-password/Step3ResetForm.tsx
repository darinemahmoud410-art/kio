"use client";

import { PasswordInput } from "@/components/features/auth/PasswordInput";
import { Button } from "@/components/ui/forms/button";
import { Loader2 } from "lucide-react";

export function Step3_ResetForm({
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    handleResetPassword,
    isLoading,
}: {
    newPassword: string;
    setNewPassword: (v: string) => void;
    confirmPassword: string;
    setConfirmPassword: (v: string) => void;
    handleResetPassword: () => void;
    isLoading: boolean;
}) {
    return (
        <>
            <div className="space-y-4">
                <div>
                    <label className="text-sm font-medium text-slate-700">New Password</label>
                    <div className="mt-1">
                        <PasswordInput value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="••••••••" className="bg-white" />
                    </div>
                </div>
                <div>
                    <label className="text-sm font-medium text-slate-700">Confirm Password</label>
                    <div className="mt-1">
                        <PasswordInput value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="••••••••" className="bg-white" />
                    </div>
                </div>
            </div>
            <Button className="w-full bg-purple-800 text-white" onClick={handleResetPassword} disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Reset Password"}
            </Button>
        </>
    );
}
