import { TagSectionPrimary } from '@/components/features/landing/TagSectionPrimary';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { COMPARISON_DATA } from '@/lib/constants/landing/comparison-data';
import { ScrollRevealItem } from '@/components/ui/ScrollReveal';
import { ScrollRevealList } from '@/components/ui/ScrollReveal';
import { KioLogoText } from '@/components/brand/KioLogoText';

export default function ComparisonSection() {
    return (
        <section className="w-full bg-purple-950 py-24 pb-54 text-white overflow-hidden">
            <div className="container mx-auto px-6">
                <ScrollRevealList className="relative">
                    <ScrollRevealItem>
                        <div className="text-center mb-20">
                            <TagSectionPrimary label="The Smart Way to Hire" whiteText={true} />
                            <h2 className="landing-headline text-4xl md:text-5xl font-bold mt-4 mb-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
                                Why Modern Companies Choose <KioLogoText />
                            </h2>
                            <p className="text-gray-200 max-w-2xl mx-auto">
                                When candidates work on real projects, their skills, collaboration, and problem-solving abilities become
                                clear.
                            </p>
                        </div>
                    </ScrollRevealItem>

                    <ScrollRevealItem>
                        <div className="grid grid-cols-3 py-6 border-b border-white/10 text-sm font-bold uppercase tracking-wider text-purple-200/40">
                            <div>Feature</div>
                            <div className="text-center">Traditional Recruitment</div>
                            <div className="text-center text-purple-300 flex items-center justify-center gap-2 flex-wrap">
                                With <KioLogoText className="text-sm md:text-base" /> Platform
                            </div>
                        </div>
                    </ScrollRevealItem>

                    {COMPARISON_DATA.map((row, index) => (
                        <ScrollRevealItem key={index}>
                            <div className="grid grid-cols-3 py-8 border-b border-white/5 items-center">
                                <div className="text-sm font-medium text-purple-200/80">{row.feature}</div>
                                <div className="text-center text-sm text-white/60">{row.traditional}</div>
                                <div className="text-center text-sm font-semibold text-white">{row.kio}</div>
                            </div>
                        </ScrollRevealItem>
                    ))}

                    <div
                        className="
                        absolute top-[-30px] right-[-10px] w-[35%] h-[calc(100%+190px)]
                        border-2 border-solid border-purple-300/40
                        rounded-[28px]
                        bg-purple-500/5 pointer-events-none -z-0
                    "
                    />

                    <div className="absolute bottom-[-100px] right-0 z-10 flex w-[33%] flex-col items-center gap-4 px-1">
                        <ButtonLink
                            text="Subscribe Now"
                            variant="primary"
                            size="lg"
                            showIcon={false}
                            className="w-full max-w-[20.625rem] min-w-0 focus-visible:ring-offset-purple-950"
                        />
                    </div>
                </ScrollRevealList>
            </div>
        </section>
    );
}
