'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/forms/button';
import { Input } from '@/components/ui/forms/input';
import { Label } from '@/components/ui/forms/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/forms/select';
import { Textarea } from '@/components/ui/forms/textarea';
import { Badge } from '@/components/ui/data-display/badge';
import type { UserProfile } from '@/types/candidate';

const professionalSchema = z.object({
    education: z.string().min(5, 'Education is required'),
    years_of_experience: z.number().min(0, 'Experience cannot be negative'),
    interests: z.string().optional(),
    category: z.enum(['frontend', 'backend', 'uiux', 'fullstack']),
});

type ProfessionalFormData = z.infer<typeof professionalSchema>;

interface ProfessionalFormProps {
    profile: UserProfile;
    onSubmit: (data: ProfessionalFormData & { skills: string[] }) => Promise<void>;
    isSubmitting: boolean;
}

export function ProfessionalForm({ profile, onSubmit, isSubmitting }: ProfessionalFormProps) {
    const [skills, setSkills] = useState<string[]>(profile.skills);
    const [skillInput, setSkillInput] = useState('');

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(professionalSchema),
        defaultValues: {
            education: profile.education,
            years_of_experience: profile.years_of_experience,
            interests: profile.interests,
            category: profile.category as 'frontend' | 'backend' | 'uiux' | 'fullstack',
        },
    });

    useEffect(() => {
        reset({
            education: profile.education,
            years_of_experience: profile.years_of_experience,
            interests: profile.interests,
            category: profile.category as 'frontend' | 'backend' | 'uiux' | 'fullstack',
        });
        setSkills(profile.skills ?? []);
    }, [profile.category, profile.education]);

    const handleAddSkill = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && skillInput.trim()) {
            e.preventDefault();
            if (!skills.includes(skillInput.trim())) {
                setSkills([...skills, skillInput.trim()]);
            }
            setSkillInput('');
        }
    };

    const handleRemoveSkill = (skillToRemove: string) => {
        setSkills(skills.filter((skill) => skill !== skillToRemove));
    };

    const onFormSubmit = async (data: ProfessionalFormData) => {
        await onSubmit({ ...data, skills });
    };

    return (
        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
            {/* AI Disclaimer */}
            <div className="flex items-start gap-3 rounded-lg bg-purple-50 border border-purple-200 p-4">
                <span className="text-purple-600 text-lg">✨</span>
                <p className="text-sm text-purple-800">
                    Our AI engine has automatically populated your professional profile from your CV. You can review and refine any field below before saving.
                </p>
            </div>
            {/* Education */}
            <div className="space-y-2">
                <Label htmlFor="education">Education</Label>
                <Input
                    id="education"
                    {...register('education')}
                    placeholder="e.g., BSc Computer Science - Stanford University"
                />
                {errors.education && <p className="text-sm text-red-600">{errors.education.message}</p>}
            </div>

            {/* Years of Experience */}
            <div className="space-y-2">
                <Label htmlFor="years_of_experience">Years of Experience</Label>
                <Input
                    id="years_of_experience"
                    type="number"
                    min="0"
                    {...register('years_of_experience', { valueAsNumber: true })}
                    placeholder="5"
                />
                {errors.years_of_experience && (
                    <p className="text-sm text-red-600">{errors.years_of_experience.message}</p>
                )}
            </div>

            {/* Skills */}
            <div className="space-y-2">
                <Label htmlFor="skills">Skills</Label>
                <Input
                    id="skills"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={handleAddSkill}
                    placeholder="Type a skill and press Enter"
                />
                <p className="text-xs text-muted-foreground">Press Enter to add each skill</p>
                <div className="flex flex-wrap gap-2 mt-2">
                    {skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="pl-3 pr-1">
                            {skill}
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="h-auto p-1 ml-1 hover:bg-transparent"
                                onClick={() => handleRemoveSkill(skill)}
                            >
                                <X className="h-3 w-3" />
                            </Button>
                        </Badge>
                    ))}
                </div>
                {skills.length === 0 && (
                    <p className="text-sm text-yellow-600">Please add at least one skill</p>
                )}
            </div>

            {/* Interests */}
            <div className="focus-auth-amber space-y-2 rounded-md">
                <Label htmlFor="interests">Interests</Label>
                <Textarea
                    id="interests"
                    {...register('interests')}
                    placeholder="e.g., Web Development, AI/ML, UI/UX Design"
                    className="min-h-[104px] max-h-[104px] resize-none overflow-y-auto border bg-white focus-visible:ring-purple-800/35"
                />
                {errors.interests && <p className="text-sm text-red-600">{errors.interests.message}</p>}
            </div>

            {/* Category / Role */}
            <div className="space-y-2">
                <Label htmlFor="category">Category / Role</Label>
                <Select
                    value={watch('category')}
                    onValueChange={(value: 'frontend' | 'backend' | 'uiux' | 'fullstack') =>
                        setValue('category', value)
                    }
                >
                    <SelectTrigger id="category">
                        <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="frontend">Frontend Developer</SelectItem>
                        <SelectItem value="backend">Backend Developer</SelectItem>
                        <SelectItem value="uiux">UI/UX Designer</SelectItem>
                        <SelectItem value="fullstack">Fullstack Developer</SelectItem>
                    </SelectContent>
                </Select>
                {errors.category && <p className="text-sm text-red-600">{errors.category.message}</p>}
            </div>

            <Button
                type="submit"
                disabled={isSubmitting || skills.length === 0}
                className="w-full kio-btn-ai-primary kio-ai-btn-clean text-white hover:text-white min-h-10"
            >
                {isSubmitting ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Saving...
                    </>
                ) : (
                    'Save Changes'
                )}
            </Button>
        </form>
    );
}
