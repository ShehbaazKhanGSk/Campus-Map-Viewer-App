'use server';

/**
 * @fileOverview Generates a route between two points on campus, considering weather conditions.
 *
 * - generateRouteWithWeatherConsiderations - A function that generates a route based on start and end points, and weather conditions.
 * - RouteInput - The input type for the generateRouteWithWeatherConsiderations function.
 * - RouteOutput - The return type for the generateRouteWithWeatherConsiderations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {getWeather} from '@/ai/tools/get-weather';

const RouteInputSchema = z.object({
  start: z.string().describe('The starting location for the route.'),
  end: z.string().describe('The destination location for the route.'),
});
export type RouteInput = z.infer<typeof RouteInputSchema>;

const RouteOutputSchema = z.object({
  route: z
    .string()
    .describe('The generated route, considering weather conditions.'),
  weatherConsiderations: z
    .string()
    .describe('Explanation of how the weather impacted the route.'),
});
export type RouteOutput = z.infer<typeof RouteOutputSchema>;

export async function generateRouteWithWeatherConsiderations(
  input: RouteInput
): Promise<RouteOutput> {
  return generateRouteWithWeatherConsiderationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRouteWithWeatherConsiderationsPrompt',
  input: {schema: RouteInputSchema},
  output: {schema: RouteOutputSchema},
  tools: [getWeather],
  prompt: `You are a campus navigation expert who generates routes between two points on campus, considering current weather conditions.

  Start location: {{{start}}}
  End location: {{{end}}}

  Use the getWeather tool to determine the current weather conditions.

  Generate a route that efficiently and safely navigates the campus, avoiding uncovered walkways in heavy rain or icy conditions. Explain how the weather conditions affected the route.
`,
});

const generateRouteWithWeatherConsiderationsFlow = ai.defineFlow(
  {
    name: 'generateRouteWithWeatherConsiderationsFlow',
    inputSchema: RouteInputSchema,
    outputSchema: RouteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
