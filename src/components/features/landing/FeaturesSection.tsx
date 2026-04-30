import { FeatureBlock } from "@/components/features/landing/FeatureBlock";
import { featureBlocks } from "@/lib/constants/landing/feature-blocks";
import { ScrollRevealList } from "@/components/ui/ScrollReveal";

export { ButtonLink } from "@/components/ui/ButtonLink";
export { TagSectionPrimary } from "@/components/features/landing/TagSectionPrimary";

export default function FeaturesSection() {
    return (
        <section className="w-full relative overflow-hidden py-24 bg-transparent">
            <div className="container mx-auto px-6 md:px-16 lg:px-24">
                <ScrollRevealList className="flex flex-col gap-8">
                    {featureBlocks.map((block, i) => (
                        <FeatureBlock key={i} {...block} />
                    ))}
                </ScrollRevealList>
            </div>
        </section>
    );
}
