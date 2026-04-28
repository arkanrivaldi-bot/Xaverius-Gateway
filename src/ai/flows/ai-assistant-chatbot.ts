'use server';
/**
 * @fileOverview An AI assistant chatbot flow for SMA XAVERIUS 1 PALEMBANG.
 *
 * - aiAssistantChatbot - A function that handles the AI assistant chatbot interactions.
 * - AiAssistantChatbotInput - The input type for the aiAssistantChatbot function.
 * - AiAssistantChatbotOutput - The return type for the aiAssistantChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiAssistantChatbotInputSchema = z.object({
  question: z.string().describe('The user\'s question about SMA XAVERIUS 1 PALEMBANG.'),
});
export type AiAssistantChatbotInput = z.infer<typeof AiAssistantChatbotInputSchema>;

const AiAssistantChatbotOutputSchema = z.object({
  answer: z.string().describe('The AI\'s concise and helpful answer to the user\'s question.'),
  relevantLinks: z.array(
    z.object({
      text: z.string().describe('A descriptive text for the relevant link.'),
      url: z.string().url().describe('The URL to the relevant section of the website.'),
    })
  ).optional().describe('An optional array of relevant links to direct the user to more information on the SMA XAVERIUS 1 PALEMBANG website.'),
});
export type AiAssistantChatbotOutput = z.infer<typeof AiAssistantChatbotOutputSchema>;

export async function aiAssistantChatbot(input: AiAssistantChatbotInput): Promise<AiAssistantChatbotOutput> {
  return aiAssistantChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiAssistantChatbotPrompt',
  input: {schema: AiAssistantChatbotInputSchema},
  output: {schema: AiAssistantChatbotOutputSchema},
  prompt: `You are an AI Assistant for SMA XAVERIUS 1 PALEMBANG. Your role is to answer questions from prospective students and parents about admissions, school policies, academic programs, and general information about the school.
Provide concise and helpful answers. If applicable, also suggest relevant links to specific sections of the school's website to direct the user to more detailed information.
If there are no relevant links, you may omit the 'relevantLinks' field.

Here are some example sections and their typical paths on the website that you can refer to:
- About Us: /about
- Admissions: /admissions
- Academic Programs: /academics
- Extracurricular Activities: /activities
- News & Events: /news
- Contact Us: /contact

User's Question: {{{question}}}`,
});

const aiAssistantChatbotFlow = ai.defineFlow(
  {
    name: 'aiAssistantChatbotFlow',
    inputSchema: AiAssistantChatbotInputSchema,
    outputSchema: AiAssistantChatbotOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
