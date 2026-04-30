'use client';

import { format } from 'date-fns';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/data-display/table';
import { Badge } from '@/components/ui/data-display/badge';
import { Briefcase, MoreHorizontal, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/forms/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/navigation/dropdown-menu';
import type { ApplicationHistoryItem } from '@/types/candidate';

interface ApplicationHistoryProps {
    applications: ApplicationHistoryItem[];
    onDelete?: (id: string) => void | Promise<void>;
}

const statusConfig: Record<
    ApplicationHistoryItem['status'],
    { label: string; className: string }
> = {
    inprogress: { label: 'In Progress', className: 'bg-orange-100 text-orange-700 border-orange-200' },
    passed: { label: 'Passed', className: 'bg-green-100 text-green-700 border-green-200' },
    under_review: { label: 'Under Review', className: 'bg-blue-100 text-blue-700 border-blue-200' },
    not_selected: { label: 'Not Selected', className: 'bg-red-100 text-red-700 border-red-200' },
};

export function ApplicationHistory({ applications, onDelete }: ApplicationHistoryProps) {
    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                    Application History
                </h2>
                <Button variant="link" className="text-purple-600">
                    View All
                </Button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-gray-100 bg-white dark:bg-neutral-950/30">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-muted/30 border-none">
                            <TableHead className="font-semibold px-6 py-4">Position</TableHead>
                            <TableHead className="font-semibold px-6 py-4">Company</TableHead>
                            <TableHead className="font-semibold px-6 py-4">Date</TableHead>
                            <TableHead className="font-semibold px-6 py-4">Status</TableHead>
                            <TableHead className="w-[50px] px-6 py-4"></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {applications.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center py-12 text-muted-foreground">
                                    <p className="font-medium text-gray-700 dark:text-gray-300">
                                        No application history yet
                                    </p>
                                    <p className="mt-1 text-sm">
                                        Your past and completed applications will appear here.
                                    </p>
                                </TableCell>
                            </TableRow>
                        ) : (
                            applications.map((application) => {
                                const config = statusConfig[application.status];
                                return (
                                    <TableRow key={application.id} className="hover:bg-muted/30">
                                        <TableCell className="font-medium">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                                                    <Briefcase className="h-5 w-5 text-purple-600" />
                                                </div>
                                                <span>{application.jobTitle}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-gray-600">{application.company}</TableCell>
                                        <TableCell className="text-gray-600">
                                            {format(new Date(application.appliedAt), 'dd MMM yyyy')}
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="outline" className={config.className}>
                                                {config.label}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8"
                                                        aria-label="Row actions"
                                                    >
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem
                                                        variant="destructive"
                                                        disabled={!onDelete}
                                                        onClick={() => {
                                                            if (
                                                                !onDelete ||
                                                                !confirm(
                                                                    'Remove this application from your history?',
                                                                )
                                                            )
                                                                return;
                                                            void Promise.resolve(onDelete(application.id));
                                                        }}
                                                    >
                                                        <Trash2 className="mr-2 h-4 w-4" />
                                                        Delete application
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                );
                            })
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
