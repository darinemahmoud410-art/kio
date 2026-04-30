"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/forms/button";
import { Card, CardContent } from "@/components/ui/layout/card";
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldSeparator,
    FieldError,
} from "@/components/ui/forms/field";
import { Input } from "@/components/ui/forms/input";
import { PasswordInput } from "@/components/features/auth/PasswordInput";
import { FaGithub, FaLinkedin, FaGoogle } from "react-icons/fa";
import { useLoginForm } from "@/hooks/auth/useLoginForm";
import { KioLogoText } from "@/components/brand/KioLogoText";

const DJANGO_URL = process.env.NEXT_PUBLIC_DJANGO_URL ?? "http://127.0.0.1:8000";

export default function LoginForm({ className, ...props }: React.ComponentProps<"div">) {
    const { form, onSubmit, isSubmitting } = useLoginForm();

    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <Card
                className="border border-white/20 shadow-2xl overflow-hidden p-0"
                style={{ backgroundImage: "url(/bg-lines.svg)", backgroundSize: "cover", backgroundPosition: "center" }}
            >
                <CardContent className="grid p-0 md:grid-cols-2">
                    <form onSubmit={onSubmit} className="p-6 md:p-8 bg-white/20 backdrop-blur-md">
                        <FieldGroup>
                            <div className="flex flex-col items-center gap-2 text-center">
                                <h1 className="landing-headline text-2xl font-bold text-neutral-900">Welcome Back!</h1>
                                <p className="text-base md:text-lg font-semibold landing-headline bg-gradient-to-r from-purple-800 via-violet-600 to-[#d97706] bg-clip-text text-transparent">
                                    Your path to Infinite Growth Starts Here
                                </p>
                                <p className="text-muted-foreground text-balance text-sm">
                                    Sign in to your account
                                </p>
                            </div>

                            <Field data-invalid={!!form.formState.errors.email} className="focus-auth-amber rounded-md">
                                <FieldLabel htmlFor="email">Email</FieldLabel>
                                <Input id="email" type="email" placeholder="r@example.com" className="bg-white auth-input-filled auth-input-autofill" {...form.register("email")} />
                                {form.formState.errors.email && (
                                    <FieldError errors={[{ message: String(form.formState.errors.email.message ?? "") }]} />
                                )}
                            </Field>

                            <Field data-invalid={!!form.formState.errors.password} className="focus-auth-amber rounded-md">
                                <div className="flex items-center">
                                    <FieldLabel htmlFor="password">Password</FieldLabel>
                                    <Link href="/reset-password" className="ml-auto text-sm text-primary no-underline hover:opacity-90">
                                        Forgot?
                                    </Link>
                                </div>
                                <PasswordInput id="password" placeholder="Rawan@123" className="bg-white auth-input-filled auth-input-autofill" {...form.register("password")} />
                                {form.formState.errors.password && (
                                    <FieldError errors={[{ message: String(form.formState.errors.password.message ?? "") }]} />
                                )}
                            </Field>

                            <Button type="submit" disabled={isSubmitting} className="w-full kio-btn-ai-primary kio-ai-btn-clean text-white hover:text-white min-h-10">
                                {isSubmitting ? "Loading..." : "Login"}
                            </Button>

                            <FieldSeparator className="*:data-[slot=field-separator-content]:bg-[#F9EEFF]">Or continue with</FieldSeparator>

                            <div className="grid grid-cols-3 gap-4">
                                <Button
                                    variant="outline"
                                    type="button"
                                    className="w-full gap-2 hover:border-amber-400 hover:bg-amber-50"
                                    onClick={() => (window.location.href = `${DJANGO_URL}/api/users/linkedin/login/?role=candidate`)}
                                    title="Continue with LinkedIn"
                                >
                                    <FaLinkedin className="size-4" />
                                </Button>
                                <Button
                                    variant="outline"
                                    type="button"
                                    className="w-full gap-2 hover:border-amber-400 hover:bg-amber-50"
                                    onClick={() => (window.location.href = `${DJANGO_URL}/api/users/github/login/?role=candidate`)}
                                    title="Continue with GitHub"
                                >
                                    <FaGithub className="size-4" />
                                </Button>
                                <Button
                                    variant="outline"
                                    type="button"
                                    className="w-full gap-2 hover:border-amber-400 hover:bg-amber-50"
                                    onClick={() => (window.location.href = `${DJANGO_URL}/api/users/google/login/?role=candidate`)}
                                    title="Continue with Google"
                                >
                                    <FaGoogle className="size-4" />
                                </Button>
                            </div>

                            <FieldDescription className="text-center">
                                Don&apos;t have an account?{" "}
                                <Link href="/signup" className="text-primary no-underline hover:opacity-90">
                                    Sign up
                                </Link>
                            </FieldDescription>
                        </FieldGroup>
                    </form>
                    <div
                            className="relative hidden md:flex flex-col items-center justify-center p-8 md:p-12 bg-purple-50/50"
                            style={{ backgroundImage: 'url(/bg-lines.svg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
                        >
                            <img src="/logo.svg" alt="KIO Logo" className="w-20 h-auto mb-6 drop-shadow-md z-10" />
                            <h2 className="text-2xl leading-tight font-bold text-center bg-gradient-to-br from-purple-800 from-10% via-violet-700 via-45% to-[#d97706] to-85% bg-clip-text] bg-clip-text text-transparent drop-shadow-sm z-10">
                            Knowledge, Intelligence,<br />Opportunities.
                                
                            </h2>
                        </div>
                </CardContent>
                
            </Card>
        </div>
    );
}
