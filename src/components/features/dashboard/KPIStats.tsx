import { Card, CardContent, CardHeader } from "@/components/ui/layout/card";
import { TrendingUp } from "lucide-react";
import { Skeleton } from "@/components/ui/feedback/skeleton";

const fmt = (n: number) => n.toLocaleString();

export function KPIStats({
    activeCampaigns,
    totalApplicants,
    simulationsPassed,
    needsReview,
    loading,
}: {
    activeCampaigns: number;
    totalApplicants: number;
    simulationsPassed: number;
    needsReview: number;
    loading: boolean;
}) {
    const cards = [
        {
            title: "Active Campaigns",
            value: fmt(activeCampaigns),
           style: { background: "#f5f3ff", border: "1px solid #ede9fe" },
iconColor: "text-violet-600",
titleColor: "text-slate-600",
valueColor: "text-slate-900",
        },
        {
            title: "Total Applicants",
            value: fmt(totalApplicants),
           style: { background: "#f5f3ff", border: "1px solid #ede9fe" },
iconColor: "text-violet-600",
titleColor: "text-slate-600",
valueColor: "text-slate-900",
        },
        {
            title: "Simulations Passed",
            value: fmt(simulationsPassed),
           style: { background: "#f5f3ff", border: "1px solid #ede9fe" },
iconColor: "text-violet-600",
titleColor: "text-slate-600",
valueColor: "text-slate-900",
        },
        {
            title: "Needs Review",
            value: fmt(needsReview),
            style: { background: "linear-gradient(135deg, #6C2BD9 0%, #7c3aed 60%, #F59E0B 100%)", borderLeft: "3px solid #F59E0B" },
            iconColor: "text-white",
            titleColor: "text-white/90",
            valueColor: "text-white",
        },
    ];

    if (loading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[0, 1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-32 rounded-2xl" />
                ))}
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((stat, i) => (
                <Card
                    key={i}
                    className="relative overflow-hidden rounded-2xl border-none shadow-sm transition-all hover:scale-[102%]"
                    style={stat.style}
                >
                    <CardHeader className="p-5 pb-0 flex flex-row items-start justify-between">
                        <div className={`text-4xl font-bold tracking-tight ${stat.valueColor}`}>{stat.value}</div>
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white/20">
                            <TrendingUp className={`w-4 h-4 ${stat.iconColor}`} strokeWidth={2.5} />
                        </div>
                    </CardHeader>
                    <CardContent className="p-5 pt-8">
                        <p className={`text-[15px] font-medium ${stat.titleColor}`}>{stat.title}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
