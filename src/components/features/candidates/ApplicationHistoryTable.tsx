import {
    Table,
    TableHeader,
    TableRow,
    TableHead,
    TableBody,
    TableCell,
} from '@/components/ui/data-display/table';
import { Badge } from '@/components/ui/data-display/badge';
import type { ApplicationHistoryItem } from '@/types/candidate';

interface ApplicationHistoryTableProps {
    applications: ApplicationHistoryItem[];
}

const statusColorMap: Record<ApplicationHistoryItem['status'], string> = {
    inprogress:   'bg-blue-100 text-blue-800',
    passed:       'bg-green-100 text-green-800',
    under_review: 'bg-yellow-100 text-yellow-800',
    not_selected: 'bg-red-100 text-red-800',
};

const statusLabel: Record<ApplicationHistoryItem['status'], string> = {
    inprogress:   'In Progress',
    passed:       'Passed',
    under_review: 'Under Review',
    not_selected: 'Not Selected',
};

export function ApplicationHistoryTable({ applications }: ApplicationHistoryTableProps) {
    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Job Title</TableHead>
                        <TableHead>Company</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {applications.map((app) => (
                        <TableRow key={app.id}>
                            <TableCell className="font-medium">{app.jobTitle}</TableCell>
                            <TableCell>{app.company}</TableCell>
                            <TableCell>
                                {new Date(app.appliedAt).toLocaleDateString('en-US', {
                                    day: '2-digit',
                                    month: 'short',
                                })}
                            </TableCell>
                            <TableCell>
                                <Badge className={statusColorMap[app.status]} variant="secondary">
                                    {statusLabel[app.status]}
                                </Badge>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}


interface ApplicationHistoryTableProps {
    applications: ApplicationHistoryItem[];
}