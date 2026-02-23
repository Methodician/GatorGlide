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
import { Sparkles, Zap } from 'lucide-react';
import { IdeaForm } from './idea-form';

export function IdeaModal() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
          <Sparkles className="mr-2 h-4 w-4" />
          Drop an Idea
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-headline">
            <Zap className="text-primary" />
            Capture Your Next Great Idea
          </DialogTitle>
          <DialogDescription>
            Just drop your raw thoughts here. Our AI will process it into a
            structured format. The more detail, the better!
          </DialogDescription>
        </DialogHeader>
        <IdeaForm onFormSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
