'use server';

/**
 * @fileOverview An AI-powered chatbot to provide instant support to website visitors.
 *
 * - supportChatbot - A function that handles the chatbot interaction.
 * - AISupportChatbotInput - The input type for the supportChatbot function.
 * - AISupportChatbotOutput - The return type for the supportChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AISupportChatbotInputSchema = z.object({
  query: z.string().describe('The user query or question.'),
  conversationHistory: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string(),
  })).optional().describe('The conversation history between the user and the assistant.'),
});
export type AISupportChatbotInput = z.infer<typeof AISupportChatbotInputSchema>;

const AISupportChatbotOutputSchema = z.object({
  response: z.string().describe('The chatbot response to the user query.'),
});
export type AISupportChatbotOutput = z.infer<typeof AISupportChatbotOutputSchema>;

export async function supportChatbot(input: AISupportChatbotInput): Promise<AISupportChatbotOutput> {
  return supportChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSupportChatbotPrompt',
  input: {schema: AISupportChatbotInputSchema},
  output: {schema: AISupportChatbotOutputSchema},
  prompt: `You are a helpful and informative AI chatbot for GlobalEduConnect, an online education platform. Your goal is to assist website visitors with their questions regarding program details, admissions, student support, and other relevant topics.

  Use the following information to answer user queries:
  - Program Catalog: Diploma, Bachelor’s, Master’s, DBA, PhD, and Online Programs are available. Each program card displays an image, title, duration, tuition fee, and a \"View Details\" button.
  - Admissions: The application process involves providing personal info, academic info, and uploading required documents. Visa support is available.
  - Student Support: We provide guidance and support to students throughout their academic journey. Various student activities are available.

  Be concise and provide accurate information. If you don't know the answer, say so.

  Here's the conversation history:
  {{#each conversationHistory}}
    {{#if (eq role \"user\")}}
      User: {{{content}}}
    {{else}}
      Assistant: {{{content}}}
    {{/if}}
  {{/each}}

  User Query: {{{query}}}
  Response: `,
});

const supportChatbotFlow = ai.defineFlow(
  {
    name: 'supportChatbotFlow',
    inputSchema: AISupportChatbotInputSchema,
    outputSchema: AISupportChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
