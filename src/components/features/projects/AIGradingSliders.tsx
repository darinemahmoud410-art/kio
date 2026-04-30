"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Label } from "@/components/ui/forms/label";
import { Slider } from "@/components/ui/forms/slider";

export function AIGradingSliders({
    projectKind,
    codeQuality,
    setCodeQuality,
    performance,
    setPerformance,
    documentation,
    setDocumentation,
    bestPractices,
    setBestPractices,
    collaboration,
    setCollaboration,
    prQuality,
    setPrQuality,
    codeReview,
    setCodeReview,
    workload,
    setWorkload,
}: {
    projectKind: "individual" | "team";
    codeQuality: number[];
    setCodeQuality: (v: number[]) => void;
    performance: number[];
    setPerformance: (v: number[]) => void;
    documentation: number[];
    setDocumentation: (v: number[]) => void;
    bestPractices: number[];
    setBestPractices: (v: number[]) => void;
    collaboration: number[];
    setCollaboration: (v: number[]) => void;
    prQuality: number[];
    setPrQuality: (v: number[]) => void;
    codeReview: number[];
    setCodeReview: (v: number[]) => void;
    workload: number[];
    setWorkload: (v: number[]) => void;
}) {
    const isTeam = projectKind === "team";
    const desc =
        (!isTeam
            ? "Weights how evaluations emphasize role alignment, structural code quality, solution efficiency, and signals related to originality versus assisted work."
            : "Weights teamwork and communication alongside implementation quality, delivery efficiency, and how rigorously contributors solve ambiguity and unblock the group.");

    const sliderCn = "[&_[role=slider]]:bg-purple-900 [&_.bg-primary]:bg-purple-900";

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">AI Grading Focus</h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{desc}</p>
            </div>

            <AnimatePresence mode="wait">
                {!isTeam ? (
                    <motion.div
                        key="individual-sliders"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-6"
                    >
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <Label className="text-sm font-medium text-slate-600 dark:text-slate-400">Role Fit</Label>
                                <span className="text-xs font-bold text-slate-900 dark:text-white">{documentation[0]}%</span>
                            </div>
                            <Slider defaultValue={[0]} value={documentation} onValueChange={setDocumentation} max={100} step={1} className={sliderCn} />
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <Label className="text-sm font-medium text-slate-600 dark:text-slate-400">Code Quality</Label>
                                <span className="text-xs font-bold text-slate-900 dark:text-white">{codeQuality[0]}%</span>
                            </div>
                            <Slider defaultValue={[0]} value={codeQuality} onValueChange={setCodeQuality} max={100} step={1} className={sliderCn} />
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <Label className="text-sm font-medium text-slate-600 dark:text-slate-400">Efficiency</Label>
                                <span className="text-xs font-bold text-slate-900 dark:text-white">{performance[0]}%</span>
                            </div>
                            <Slider defaultValue={[0]} value={performance} onValueChange={setPerformance} max={100} step={1} className={sliderCn} />
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <Label className="text-sm font-medium text-slate-600 dark:text-slate-400">Cheating Risk</Label>
                                <span className="text-xs font-bold text-slate-900 dark:text-white">{bestPractices[0]}%</span>
                            </div>
                            <Slider defaultValue={[0]} value={bestPractices} onValueChange={setBestPractices} max={100} step={1} className={sliderCn} />
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="team-sliders"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-6"
                    >
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <Label className="text-sm font-medium text-slate-600 dark:text-slate-400">Code Quality</Label>
                                <span className="text-xs font-bold text-slate-900 dark:text-white">{codeQuality[0]}%</span>
                            </div>
                            <Slider defaultValue={[0]} value={codeQuality} onValueChange={setCodeQuality} max={100} step={1} className={sliderCn} />
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <Label className="text-sm font-medium text-slate-600 dark:text-slate-400">Performance</Label>
                                <span className="text-xs font-bold text-slate-900 dark:text-white">{performance[0]}%</span>
                            </div>
                            <Slider defaultValue={[0]} value={performance} onValueChange={setPerformance} max={100} step={1} className={sliderCn} />
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <Label className="text-sm font-medium text-slate-600 dark:text-slate-400">Documentation & Commits</Label>
                                <span className="text-xs font-bold text-slate-900 dark:text-white">{documentation[0]}%</span>
                            </div>
                            <Slider defaultValue={[0]} value={documentation} onValueChange={setDocumentation} max={100} step={1} className={sliderCn} />
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <Label className="text-sm font-medium text-slate-600 dark:text-slate-400">Best Practices</Label>
                                <span className="text-xs font-bold text-slate-900 dark:text-white">{bestPractices[0]}%</span>
                            </div>
                            <Slider defaultValue={[0]} value={bestPractices} onValueChange={setBestPractices} max={100} step={1} className={sliderCn} />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
