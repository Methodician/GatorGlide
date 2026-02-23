'use client';

import { useEffect, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { addIdeaAction, type AddIdeaState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Label } from '../ui/label';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Processing...
        </>
      ) : (
        'Process with AI & Submit'
      )}
    </Button>
  );
}

const initialState: AddIdeaState = {};

type IdeaFormProps = {
  onFormSuccess: () => void;
};

export function IdeaForm({ onFormSuccess }: IdeaFormProps) {
  const [state, formAction] = useActionState(addIdeaAction, initialState);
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
      <div className="grid gap-2">
        <Label htmlFor="brainDumpText">Brain Dump</Label>
        <Textarea
          id="brainDumpText"
          name="brainDumpText"
          placeholder="e.g., 'The login button is misaligned on mobile, it looks weird. Also, we should probably add a loading spinner when the user clicks it.'"
          className="min-h-[120px]"
          required
        />
      </div>
      <SubmitButton />
    </form>
  );
}
