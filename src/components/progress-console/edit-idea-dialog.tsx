'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Edit } from 'lucide-react';
import { EditIdeaForm } from './edit-idea-form';
import type { Idea } from '@/lib/types';

type EditIdeaDialogProps = {
  idea: Idea;
};

export function EditIdeaDialog({ idea }: EditIdeaDialogProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <Edit className="h-4 w-4" />
          <span className="sr-only">Edit Idea</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-headline">Edit Idea</DialogTitle>
          <DialogDescription>
            Refine the details of this idea or update its status.
          </DialogDescription>
        </DialogHeader>
        <EditIdeaForm idea={idea} onFormSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
