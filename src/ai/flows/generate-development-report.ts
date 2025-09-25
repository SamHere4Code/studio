// src/ai/flows/generate-development-report.ts
'use server';

/**
 * @fileOverview Generates a report summarizing top development demands in a State/UT.
 *
 * - generateDevelopmentReport - A function that generates the development report.
 * - GenerateDevelopmentReportInput - The input type for the generateDevelopmentReport function.
 * - GenerateDevelopmentReportOutput - The return type for the generateDevelopmentReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDevelopmentReportInputSchema = z.object({
  stateUt: z.string().describe('The State/UT for which the report is generated.'),
  timePeriod: z.enum(['weekly', 'monthly']).describe('The time period for the report (weekly or monthly).'),
  reportFormat: z.enum(['text', 'markdown']).default('text').describe('The desired format of the report (text or markdown).'),
  numPosts: z.number().default(10).describe('The number of top posts to include in the report'),
});

export type GenerateDevelopmentReportInput = z.infer<typeof GenerateDevelopmentReportInputSchema>;

const GenerateDevelopmentReportOutputSchema = z.object({
  report: z.string().describe('The generated development report.'),
});

export type GenerateDevelopmentReportOutput = z.infer<typeof GenerateDevelopmentReportOutputSchema>;

async function getTopDevelopmentDemands(stateUt: string, timePeriod: string, numPosts: number): Promise<string[]> {
  // TODO: Implement fetching top development demands from Firebase or other data source
  // based on likes and reposts within the specified time period.
  // This is a placeholder implementation.

  // Example:
  return [
    `Road infrastructure improvements in ${stateUt}`,
    `Better access to healthcare services in rural ${stateUt}`,
    `Improved educational facilities in ${stateUt}`,
  ].slice(0, numPosts);
}

export async function generateDevelopmentReport(input: GenerateDevelopmentReportInput): Promise<GenerateDevelopmentReportOutput> {
  return generateDevelopmentReportFlow(input);
}

const generateDevelopmentReportPrompt = ai.definePrompt({
  name: 'generateDevelopmentReportPrompt',
  input: {schema: GenerateDevelopmentReportInputSchema},
  output: {schema: GenerateDevelopmentReportOutputSchema},
  prompt: `You are a helpful assistant for government officials. Your task is to generate a development report for a specific State/UT based on the top development demands.

  State/UT: {{{stateUt}}}
  Time Period: {{{timePeriod}}}
  Report Format: {{{reportFormat}}}

  Top Development Demands:
  {{#each topDevelopmentDemands}}- {{{this}}}
  {{/each}}

  Please generate a concise and informative report summarizing these demands.  The report should be formatted as {{{reportFormat}}}.
  The report should start with an executive summary, followed by a list of demands.
  If reportFormat is markdown, use appropriate markdown syntax.
  `,
});

const generateDevelopmentReportFlow = ai.defineFlow(
  {
    name: 'generateDevelopmentReportFlow',
    inputSchema: GenerateDevelopmentReportInputSchema,
    outputSchema: GenerateDevelopmentReportOutputSchema,
  },
  async input => {
    const topDevelopmentDemands = await getTopDevelopmentDemands(input.stateUt, input.timePeriod, input.numPosts);

    const {output} = await generateDevelopmentReportPrompt({
      ...input,
      topDevelopmentDemands,
    });
    return output!;
  }
);
