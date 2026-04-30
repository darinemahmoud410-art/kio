import { useState } from "react";
import { signOut } from "next-auth/react";
import { toast } from "sonner";

export function useSecurityTab() {
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const handleUpdatePassword = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const res = await fetch("/api/users/change-password/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    current_password: currentPassword,
                    new_password: newPassword,
                    confirm_password: confirmPassword,
                }),
            });
            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                toast.error((data as any).detail ?? "Failed to update password");
                return;
            }
            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");
            toast.success("Password updated successfully");
        } catch {
            toast.error("Network error — please try again");
        } finally {
            setSaving(false);
        }
    };

    const handleDeleteWorkspace = async () => {
        if (!window.confirm("Are you sure you want to permanently delete this workspace? This cannot be undone.")) return;
        setDeleting(true);
        try {
            const res = await fetch("/api/users/workspace/", { method: "DELETE" });
            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                toast.error((data as any).detail ?? "Failed to delete workspace");
                return;
            }
            toast.success("Workspace deleted");
            await signOut({ callbackUrl: "/" });
        } catch {
            toast.error("Network error — please try again");
        } finally {
            setDeleting(false);
        }
    };

    const handleLogoutSession = () => {
        toast.success("Session logged out");
    };

    const isFormValid = !saving && currentPassword && newPassword && confirmPassword && (newPassword === confirmPassword);

    return {
        passwords: { currentPassword, newPassword, confirmPassword },
        setters: { setCurrentPassword, setNewPassword, setConfirmPassword },
        saving,
        deleting,
        isFormValid,
        handleUpdatePassword,
        handleDeleteWorkspace,
        handleLogoutSession
    };
}