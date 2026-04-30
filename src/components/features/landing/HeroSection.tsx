'use client';

import Image from 'next/image';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { CircuitBoardPattern } from '@/components/features/landing/CircuitBoardPattern';

export default function HeroSection() {
    return (
        <section className="relative isolate min-h-[min(920px,100svh)] w-full pb-16 md:pb-24 pt-28 md:pt-36">
            {/* Full-area backdrop + melt mask */}
            <div className="absolute inset-0 -z-[2]">
                <div
                    className="absolute inset-0"
                    style={{
                        maskImage: 'linear-gradient(to bottom, black 30%, rgba(0,0,0,0.8) 50%, transparent 90%)',
                        WebkitMaskImage: 'linear-gradient(to bottom, black 30%, rgba(0,0,0,0.8) 50%, transparent 90%)',
                    }}
                >
                    <Image src="/heroBG.png" alt="" fill priority sizes="100vw" className="object-cover object-center opacity-30" />
                </div>
            </div>

            {/* Circuit watermark — right */}
            <div className="pointer-events-none absolute inset-y-8 right-0 -z-[1] w-[min(100%,720px)] flex items-center justify-end mix-blend-overlay opacity-10">
                <CircuitBoardPattern className="h-full max-h-[880px] w-auto min-w-[320px]" />
            </div>

            <div className="relative z-10 mx-auto max-w-6xl px-4 text-center">
                <ScrollReveal>
                    <h1 className="landing-headline text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight drop-shadow-md">
                        Smarter Hiring
                        <Image
                            src="/logo.svg"
                            width={62}
                            height={62}
                            alt=""
                            className="inline-block align-middle mx-5 rotate-[-15deg] object-contain brightness-0 invert"
                        />
                        Starts <br />
                        with{' '}
                        <span className="bg-gradient-to-r from-purple-800 via-violet-600 to-[#d97706] bg-clip-text text-transparent drop-shadow-none">
                            Real Work
                        </span>
                    </h1>
                </ScrollReveal>

                <ScrollReveal delay={0.05}>
                    <p className="max-w-2xl mx-auto text-white/85 text-lg">
                        An intelligent, data-driven web platform that enables companies to evaluate candidates based on real
                        performance, teamwork, and practical skills.
                    </p>
                </ScrollReveal>

                <ScrollReveal delay={0.2} className="flex flex-col items-center">
                    <div className="mt-[52px] flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xs mx-auto sm:max-w-none">
                        <ButtonLink text="Get your 14 Days Trial" variant="primary" size="lg" showIcon={true} />
                        <ButtonLink text="Watch your Demo" variant="ghost" size="lg" showIcon={false} className="min-w-[230px] text-white border-white/30 hover:bg-white/15 hover:text-white" />
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={0.35}>
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-white/90">
                        <span>Instant Deployment</span>
                        <span className="w-1 h-1 rounded-full bg-white/50" />
                        <span>Privacy-First Architecture</span>
                        <span className="w-1 h-1 rounded-full bg-white/50" />
                        <span>Enterprise-Grade Security</span>
                    </div>
                </ScrollReveal>
            </div>

            {/* Dashboard screenshot — radial edge melt */}
            <ScrollReveal delay={0.45} className="relative z-10 mt-14 w-full flex justify-center px-4 md:px-10">
                <div className="relative w-full max-w-[1400px] rounded-2xl shadow-[0_28px_64px_-18px_rgb(15_23_42_/_0.35)]">
                    <div
                        className="rounded-2xl overflow-hidden"
                        style={{
                            maskImage: 'radial-gradient(ellipse 92% 88% at 50% 48%, black 52%, transparent 100%)',
                            WebkitMaskImage: 'radial-gradient(ellipse 92% 88% at 50% 48%, black 52%, transparent 100%)',
                        }}
                    >
                        <Image
                            src="/herosection-img.png"
                            alt=""
                            width={1400}
                            height={800}
                            className="w-full h-auto block"
                            priority
                        />
                    </div>
                </div>
            </ScrollReveal>
        </section>
    );
}
