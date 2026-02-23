'use client';

import { useEffect, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { updateIdeaAction, type UpdateIdeaState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { STATUSES } from '@/lib/constants';
import type { Idea } from '@/lib/types';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Saving...
        </>
      ) : (
        'Save Changes'
      )}
    </Button>
  );
}

const initialState: UpdateIdeaState = {};

type EditIdeaFormProps = {
  idea: Idea;
  onFormSuccess: () => void;
};

export function EditIdeaForm({ idea, onFormSuccess }: EditIdeaFormProps) {
  const [state, formAction] = useActionState(updateIdeaAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.success) {
      toast({
        title: 'Success!',
        description: state.message,
      });
      onFormSuccess();
    } else if (state?.message) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast, onFormSuccess]);

  return (
    <form action={formAction} className="grid gap-4 py-4">
      <input type="hidden" name="id" value={idea.id} />
      <div className="grid gap-2">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          name="title"
          defaultValue={idea.title}
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="summary">Summary</Label>
        <Textarea
          id="summary"
          name="summary"
          defaultValue={idea.summary}
          required
          className="min-h-[100px]"
        />
      </div>
       <div className="grid gap-2">
        <Label htmlFor="status">Status</Label>
        <Select name="status" defaultValue={idea.status}>
          <SelectTrigger>
            <SelectValue placeholder="Select a status" />
          </SelectTrigger>
          <SelectContent>
            {STATUSES.map((status) => (
              <SelectItem key={status} value={status}>
                {status}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

       <div className="grid gap-2">
        <Label>Original Brain Dump</Label>
        <div className='text-sm text-muted-foreground p-3 bg-muted/50 rounded-md border'>
            {idea.brainDumpText}
        </div>
      </div>
      
      <SubmitButton />
    </form>
  );
}
