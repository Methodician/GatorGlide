'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { processIdeaWithAi } from '@/ai/flows/ai-idea-processor';
import { addIdea, updateIdea } from '@/lib/firebase/firestore';
import { STATUSES } from '@/lib/constants';

const addIdeaSchema = z.object({
  brainDumpText: z.string().min(10, 'Please enter a more detailed idea.'),
});

const updateIdeaSchema = z.object({
  id: z.string(),
  title: z.string().min(5, 'Title must be at least 5 characters.'),
  summary: z.string().min(10, 'Summary must be at least 10 characters.'),
  status: z.enum(STATUSES),
});

export type AddIdeaState = {
  message?: string;
  success?: boolean;
};

export async function addIdeaAction(
  prevState: AddIdeaState,
  formData: FormData
): Promise<AddIdeaState> {
  const validatedFields = addIdeaSchema.safeParse({
    brainDumpText: formData.get('brainDumpText'),
  });

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.flatten().fieldErrors.brainDumpText?.[0],
    };
  }

  try {
    const { brainDumpText } = validatedFields.data;
    const aiResult = await processIdeaWithAi({ brainDumpText });

    if (!aiResult) {
      throw new Error('AI processing failed to return a result.');
    }

    const result = await addIdea({
      brainDumpText,
      ...aiResult,
    });

    if (!result.success) {
      return { message: result.error || 'Failed to save idea to the database.' };
    }

    revalidatePath('/');
    return { success: true, message: 'Idea captured and processed successfully!' };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred.';
    return {
      message: `Failed to process idea: ${errorMessage}`,
    };
  }
}

export type UpdateIdeaState = {
  message?: string;
  success?: boolean;
};

export async function updateIdeaAction(
  prevState: UpdateIdeaState,
  formData: FormData
): Promise<UpdateIdeaState> {
  const validatedFields = updateIdeaSchema.safeParse({
    id: formData.get('id'),
    title: formData.get('title'),
    summary: formData.get('summary'),
    status: formData.get('status'),
  });

  if (!validatedFields.success) {
    const errors = validatedFields.error.flatten().fieldErrors;
    const errorMessage = Object.values(errors).flat().join(', ');
    return {
      message: errorMessage || 'Invalid data provided.',
    };
  }

  try {
    const { id, ...dataToUpdate } = validatedFields.data;
    const result = await updateIdea(id, dataToUpdate);
    
    if (!result.success) {
      return { message: result.error || 'Failed to update idea in the database.' };
    }

    revalidatePath('/');
    return { success: true, message: 'Idea updated successfully!' };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred.';
    return {
      message: `Failed to update idea: ${errorMessage}`,
    };
  }
}
