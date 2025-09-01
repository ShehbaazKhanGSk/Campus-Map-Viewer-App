"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { buildings } from "@/lib/campus-data";
import { generateRouteAction } from "@/app/actions/generate-route";
import type { RouteOutput } from "@/ai/flows/generate-route-with-weather-considerations";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  LoaderCircle,
  Route,
  Cloudy,
  Snowflake,
  Sun,
  Umbrella,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const RouteSchema = z.object({
  start: z.string().min(1, "Please select a starting point."),
  end: z.string().min(1, "Please select a destination."),
});

export function RouteFinder() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RouteOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof RouteSchema>>({
    resolver: zodResolver(RouteSchema),
    defaultValues: {
      start: "",
      end: "",
    },
  });

  async function onSubmit(values: z.infer<typeof RouteSchema>) {
    if (values.start === values.end) {
      form.setError("end", {
        type: "manual",
        message: "Start and end points cannot be the same.",
      });
      return;
    }
    setLoading(true);
    setResult(null);
    const response = await generateRouteAction(values);
    setLoading(false);

    if (response.success && response.data) {
      setResult(response.data);
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: response.error,
      });
    }
  }

  const getWeatherIcon = (considerations: string) => {
    const lower = considerations.toLowerCase();
    if (lower.includes("rain") || lower.includes("drizzle"))
      return <Umbrella className="h-5 w-5 text-blue-500" />;
    if (lower.includes("snow") || lower.includes("ice") || lower.includes("icy"))
      return <Snowflake className="h-5 w-5 text-cyan-300" />;
    if (lower.includes("sun") || lower.includes("clear"))
      return <Sun className="h-5 w-5 text-yellow-500" />;
    return <Cloudy className="h-5 w-5 text-gray-500" />;
  };

  return (
    <Card className="flex h-full flex-col shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">Route Generator</CardTitle>
        <CardDescription>
          Find the best path between two points on campus.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="start"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Start</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a starting point" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {buildings.map((building) => (
                        <SelectItem key={building.id} value={building.name}>
                          {building.name} ({building.abbreviation})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="end"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>End</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a destination" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {buildings.map((building) => (
                        <SelectItem key={building.id} value={building.name}>
                          {building.name} ({building.abbreviation})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={loading}>
              {loading && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
              Generate Route
            </Button>
          </form>
        </Form>

        {(loading || result) && (
          <div className="mt-6">
            <Separator />
            <div className="mt-6">
              {loading && (
                <div className="flex flex-col items-center justify-center space-y-2 text-muted-foreground">
                  <LoaderCircle className="h-8 w-8 animate-spin" />
                  <p>Generating route considering weather...</p>
                </div>
              )}
              {result && (
                <div className="animate-in fade-in duration-500">
                  <ScrollArea className="h-[300px] rounded-md border p-4">
                    <div className="space-y-4">
                      <div>
                        <h3 className="flex items-center gap-2 font-semibold">
                          <Route className="h-5 w-5 text-primary" />
                          Your Route
                        </h3>
                        <p className="mt-2 text-sm">{result.route}</p>
                      </div>
                      <Separator />
                      <div>
                        <h3 className="flex items-center gap-2 font-semibold">
                          {getWeatherIcon(result.weatherConsiderations)}
                          Weather Considerations
                        </h3>
                        <p className="mt-2 text-sm">
                          {result.weatherConsiderations}
                        </p>
                      </div>
                    </div>
                  </ScrollArea>
                </div>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
