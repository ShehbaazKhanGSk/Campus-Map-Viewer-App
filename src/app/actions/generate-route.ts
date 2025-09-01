"use server";

import {
  generateRouteWithWeatherConsiderations,
  type RouteInput,
} from "@/ai/flows/generate-route-with-weather-considerations";

export async function generateRouteAction(input: RouteInput) {
  try {
    const output = await generateRouteWithWeatherConsiderations(input);
    return { success: true, data: output };
  } catch (error) {
    console.error("Error generating route:", error);
    return {
      success: false,
      error: "Failed to generate route. Please try again later.",
    };
  }
}
