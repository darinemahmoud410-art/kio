'use client';

import { Mail, Phone, MapPin, Briefcase, Calendar } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/data-display/avatar';
import { Card, CardContent } from '@/components/ui/layout/card';
import { Progress } from '@/components/ui/feedback/progress';
import { Badge } from '@/components/ui/data-display/badge';
import type { UserProfile } from '@/types/candidate';

interface ProfileSidebarProps {
    profile: UserProfile;
}

export function ProfileSidebar({ profile }: ProfileSidebarProps) {
    const initials = profile.full_name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

    return (
        <div className="space-y-6">
            {/* Main Profile Card */}
            <Card className="shadow-sm">
                <CardContent className="pt-6">
                    <div className="flex flex-col items-center text-center space-y-4">
                        {/* Avatar */}
                        <Avatar className="h-24 w-24 border-4 border-purple-100">
                            <AvatarImage src={profile.avatar_url} alt={profile.full_name} />
                            <AvatarFallback className="bg-purple-600 text-white text-2xl">
                                {initials}
                            </AvatarFallback>
                        </Avatar>

                        {/* Name & Role */}
                        <div>
                            <h2 className="text-xl font-semibold">{profile.full_name}</h2>
                            <p className="text-sm text-purple-600 mt-1 font-medium">
                                {profile.category.charAt(0).toUpperCase() + profile.category.slice(1)} Developer
                            </p>
                        </div>

                        <p className="text-sm text-muted-foreground px-2">
                            Passionate developer focused on building innovative solutions and delivering exceptional user experiences.
                        </p>

                        {/* Contact Info */}
                        <div className="w-full space-y-3 text-sm pt-4 border-t">
                            <div className="flex items-center gap-3 text-muted-foreground">
                                <MapPin className="h-4 w-4 text-purple-600 flex-shrink-0" />
                                <span className="text-left truncate">{profile.address.split(',')[0]}</span>
                            </div>
                            <div className="flex items-center gap-3 text-muted-foreground">
                                <Briefcase className="h-4 w-4 text-purple-600 flex-shrink-0" />
                                <span className="text-left">{profile.years_of_experience} Years Experience</span>
                            </div>
                            <div className="flex items-center gap-3 text-muted-foreground">
                                <Calendar className="h-4 w-4 text-purple-600 flex-shrink-0" />
                                <span className="text-left">Joined 2024</span>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Profile Completion Card */}
            <Card className="shadow-sm bg-gradient-to-br from-purple-600 to-purple-700 text-white">
                <CardContent className="pt-6">
                    <div className="space-y-4">
                        <div className="text-center">
                            <p className="text-sm opacity-90 mb-2">Profile Completion</p>
                            <div className="text-4xl font-bold mb-1">
                                {profile.profile_completion_percentage}%
                            </div>
                            <p className="text-xs opacity-75">
                                {profile.profile_completion_percentage < 100
                                    ? 'Almost there! Complete your profile'
                                    : 'Your profile is complete!'}
                            </p>
                        </div>
                        <Progress value={profile.profile_completion_percentage} className="h-2 bg-purple-800" />
                    </div>
                </CardContent>
            </Card>

            {/* Skills Tags */}
            <Card className="shadow-sm">
                <CardContent className="pt-6">
                    <h3 className="font-semibold mb-3">Top Skills</h3>
                    <div className="flex flex-wrap gap-2">
                        {profile.skills.slice(0, 6).map((skill) => (
                            <Badge
                                key={skill}
                                variant="secondary"
                                className="bg-purple-100 text-purple-700 hover:bg-purple-200"
                            >
                                {skill}
                            </Badge>
                        ))}
                    </div>
                    {profile.skills.length > 6 && (
                        <p className="text-xs text-muted-foreground mt-3">
                            +{profile.skills.length - 6} more skills
                        </p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
