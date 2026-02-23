'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Idea, IdeaStatus } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { EditIdeaDialog } from './edit-idea-dialog';

type IdeaTableProps = {
  ideas: Idea[];
};

const statusColors: Record<IdeaStatus, string> = {
  Triage: 'bg-yellow-400/20 text-yellow-300 border-yellow-400/30',
  Documented: 'bg-blue-400/20 text-blue-300 border-blue-400/30',
  'In Progress': 'bg-purple-400/20 text-purple-300 border-purple-400/30',
  'Clarification Requested': 'bg-orange-400/20 text-orange-300 border-orange-400/30',
  Review: 'bg-indigo-400/20 text-indigo-300 border-indigo-400/30',
  Addressed: 'bg-green-400/20 text-green-300 border-green-400/30',
  Closed: 'bg-gray-400/20 text-gray-300 border-gray-400/30',
};

export function IdeaTable({ ideas }: IdeaTableProps) {
  if (ideas.length === 0) {
    return (
        <div className="text-center py-10 border-2 border-dashed border-muted rounded-lg">
            <h3 className="text-xl font-semibold text-foreground">No ideas yet!</h3>
            <p className="text-muted-foreground mt-2">Click "Drop an Idea" to get started.</p>
        </div>
    )
  }
  
  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[40%]">Title</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Labels</TableHead>
            <TableHead>Created</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ideas.map((idea) => (
            <TableRow key={idea.id}>
              <TableCell className="font-medium">
                <div className="font-bold">{idea.title}</div>
                <div className="text-sm text-muted-foreground truncate max-w-md">
                  {idea.summary}
                </div>
              </TableCell>
              <TableCell>
                <Badge
                  variant="outline"
                  className={statusColors[idea.status]}
                >
                  {idea.status}
                </Badge>
              </TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-1">
                  {idea.labels.map((label) => (
                    <Badge key={label} variant="secondary">
                      {label}
                    </Badge>
                  ))}
                </div>
              </TableCell>
              <TableCell>
                {formatDistanceToNow(new Date(idea.createdAt), {
                  addSuffix: true,
                })}
              </TableCell>
              <TableCell className="text-right">
                <EditIdeaDialog idea={idea} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
