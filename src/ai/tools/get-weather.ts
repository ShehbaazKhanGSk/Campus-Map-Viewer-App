'use server';

/**
 * @fileOverview A tool to get the current weather conditions.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const weatherConditions = [
  'Sunny and clear',
  'Light rain and breezy',
  'Heavy snow and icy conditions',
  'Overcast with a chance of showers',
  'Foggy and cool',
];

export const getWeather = ai.defineTool(
  {
    name: 'getWeather',
    description: 'Returns the current weather conditions on campus.',
    inputSchema: z.object({}),
    outputSchema: z.string(),
  },
  async () => {
    return weatherConditions[
      Math.floor(Math.random() * weatherConditions.length)
    ];
  }
);
