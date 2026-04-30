import { TagSectionPrimary } from "@/components/features/landing/TagSectionPrimary";
import { WorkflowCard } from "./WorkflowCard";
import { CANDIDATE_STEPS, RECRUITER_STEPS } from "@/lib/constants/landing/workflow-steps";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ScrollRevealItem } from "@/components/ui/ScrollReveal";
import { ScrollRevealList } from "@/components/ui/ScrollReveal";
import { KioLogoText } from "@/components/brand/KioLogoText";

export default function HowItWorks() {
    return (
        <section className="w-full py-24 bg-transparent relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-6xl relative z-10">
                <ScrollReveal className="text-center mb-20 flex flex-col items-center">
                    <TagSectionPrimary label="STEP-BY-STEP" />
                    <h2 className="landing-headline text-5xl font-bold text-purple-950 mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
                        How <KioLogoText /> Works
                    </h2>
                </ScrollReveal>

                <div className="mb-20">
                    <h3 className="text-[20px] font-bold text-purple-950 mb-10">Candidate</h3>
                    <ScrollRevealList className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {CANDIDATE_STEPS.map((step, i) => (
                            <ScrollRevealItem key={i}>
                                <WorkflowCard {...step} />
                            </ScrollRevealItem>
                        ))}
                    </ScrollRevealList>
                </div>

                <div>
                    <h3 className="text-[20px] font-bold text-purple-950 mb-10">Recruiter</h3>
                    <ScrollRevealList className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {RECRUITER_STEPS.map((step, i) => (
                            <ScrollRevealItem key={i}>
                                <WorkflowCard {...step} />
                            </ScrollRevealItem>
                        ))}
                    </ScrollRevealList>
                </div>
            </div>
        </section>
    );
}
