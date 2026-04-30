'use client';

import type { Variants } from 'framer-motion';
import { IconCheck, IconHelpCircle } from '@tabler/icons-react';
import { Card } from '@/components/ui/layout/card';
import { TagSectionPrimary } from '@/components/features/landing/TagSectionPrimary';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { PRICING_PLANS } from '@/lib/constants/landing/pricing-plans';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { ScrollRevealItem } from '@/components/ui/ScrollReveal';
import { ScrollRevealList } from '@/components/ui/ScrollReveal';
import { KioLogoText } from '@/components/brand/KioLogoText';

const HIGHLIGHT_VARIANTS: Variants = {
    hidden: { opacity: 0, y: 30, scale: 0.97 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function PricingSection() {
    return (
        <section className="w-full py-24 bg-transparent relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-12 max-w-[1400px] relative z-10">
                <ScrollReveal className="text-center mb-16 flex flex-col items-center">
                    <TagSectionPrimary label="FLEXIBLE PLANS" />
                    <h2 className="landing-headline text-4xl md:text-5xl font-bold text-purple-950 mt-6 mb-6">Plans Designed to Grow With You</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-center">
                        Whether you&apos;re just starting out or scaling rapidly,{' '}
                        <KioLogoText className="text-lg md:text-xl" /> adapts to your hiring needs with flexible, transparent pricing.
                    </p>
                </ScrollReveal>

                <ScrollRevealList className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full items-stretch">
                    {PRICING_PLANS.map((plan, i) => (
                        <ScrollRevealItem key={i} variants={plan.highlight ? HIGHLIGHT_VARIANTS : undefined}>
                            <Card
                                className={`relative flex w-full flex-col p-10 rounded-[32px] border bg-white/90 backdrop-blur-sm shadow-[0px_10px_30px_rgba(0,0,0,0.04)] transition-all duration-300 hover:shadow-xl hover:border-amber-300/60 hover:shadow-amber-100/50 ${
                                    plan.highlight
                                        ? 'border-2 border-primary shadow-md md:scale-105 z-10'
                                        : 'border-white/60'
                                }`}
                            >
                                <div className="text-center mb-8">
                                    <h3 className="text-[36px] font-bold text-purple-950 mb-4">{plan.name}</h3>
                                    <p className="text-gray-600 text-[17px] leading-relaxed min-h-[50px]">{plan.desc}</p>
                                </div>

                                <div className="mb-10 flex w-full shrink-0 flex-col items-stretch">
                                    <ButtonLink text="Get a demo" variant="primary" size="pricing" showIcon={false} />
                                </div>

                                <div className="space-y-5 flex-grow">
                                    <p className="font-bold text-purple-950 mb-4 text-[16px]">This plan includes:</p>
                                    {plan.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-start gap-3">
                                            <div className="mt-0.5 shrink-0">
                                                <IconCheck className="h-5 w-5 text-purple-600" />
                                            </div>
                                            <span className="text-[15px] text-purple-900/80 leading-snug">{feature}</span>
                                            <IconHelpCircle className="h-4 w-4 text-gray-400 mt-1 cursor-help shrink-0" />
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        </ScrollRevealItem>
                    ))}
                </ScrollRevealList>
            </div>
        </section>
    );
}
