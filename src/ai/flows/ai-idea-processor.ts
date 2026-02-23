'use server';
/**
 * @fileOverview An AI agent that processes raw brain-dump ideas into structured issue formats.
 *
 * - processIdeaWithAi - A function that handles the AI-powered idea processing.
 * - AiIdeaProcessorInput - The input type for the processIdeaWithAi function.
 * - AiIdeaProcessorOutput - The return type for the processIdeaWithAi function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiIdeaProcessorInputSchema = z.object({
  brainDumpText: z.string().describe('The raw, unstructured brain-dump text from the user.'),
});
export type AiIdeaProcessorInput = z.infer<typeof AiIdeaProcessorInputSchema>;

const AiIdeaProcessorOutputSchema = z.object({
  title: z.string().describe('A concise and descriptive title for the idea.'),
  summary: z.string().describe('A brief, one-paragraph summary of the idea.'),
  labels: z
    .array(z.string())
    .describe('An array of relevant keywords or labels for categorization (e.g., "feature", "bug", "UI", "backend").'),
});
export type AiIdeaProcessorOutput = z.infer<typeof AiIdeaProcessorOutputSchema>;

export async function processIdeaWithAi(input: AiIdeaProcessorInput): Promise<AiIdeaProcessorOutput> {
  return aiIdeaProcessorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiIdeaProcessorPrompt',
  input: {schema: AiIdeaProcessorInputSchema},
  output: {schema: AiIdeaProcessorOutputSchema},
  prompt: `You are an expert project manager assistant. Your task is to take raw, unstructured brain-dump text and transform it into a well-defined and categorized issue.

Analyze the following brain-dump text and generate a structured title, a concise summary, and a list of relevant labels. Focus on extracting the core request, problem, or feature from the text.

Brain-dump text: """{{{brainDumpText}}}"""`,
});

const aiIdeaProcessorFlow = ai.defineFlow(
  {
    name: 'aiIdeaProcessorFlow',
    inputSchema: AiIdeaProcessorInputSchema,
    outputSchema: AiIdeaProcessorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('AI did not return a valid output for idea processing.');
    }
    return output;
  }
);
