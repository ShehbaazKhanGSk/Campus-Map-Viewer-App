"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { poiCategories } from "@/lib/campus-data";
import { Accessibility, Settings } from "lucide-react";

export function SettingsView() {
  const [poiToggles, setPoiToggles] = useState({
    library: true,
    parking: true,
    cafe: true,
  });
  const [accessibilityMode, setAccessibilityMode] = useState(false);

  const handlePoiToggle = (category: keyof typeof poiToggles) => {
    setPoiToggles((prev) => ({ ...prev, [category]: !prev[category] }));
  };

  return (
    <Card className="mx-auto max-w-2xl shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Settings /> App Settings
        </CardTitle>
        <CardDescription>Customize your map experience.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="mb-2 text-lg font-semibold">Points of Interest</h3>
          <p className="mb-4 text-sm text-muted-foreground">
            Choose which points of interest to display. (Demonstration only)
          </p>
          <div className="space-y-4">
            {Object.entries(poiCategories).map(
              ([key, { label, icon: Icon }]) => (
                <div key={key} className="flex items-center justify-between">
                  <Label
                    htmlFor={key}
                    className="flex cursor-pointer items-center gap-2"
                  >
                    <Icon className="h-5 w-5 text-primary" />
                    <span>{label}</span>
                  </Label>
                  <Switch
                    id={key}
                    checked={poiToggles[key as keyof typeof poiToggles]}
                    onCheckedChange={() =>
                      handlePoiToggle(key as keyof typeof poiToggles)
                    }
                  />
                </div>
              )
            )}
          </div>
        </div>

        <Separator />

        <div>
          <h3 className="mb-2 text-lg font-semibold">Accessibility</h3>
          <div className="flex items-center justify-between">
            <Label
              htmlFor="accessibility-mode"
              className="flex cursor-pointer items-center gap-2"
            >
              <Accessibility className="h-5 w-5 text-primary" />
              <span>Wheelchair Accessible Routes</span>
            </Label>
            <Switch
              id="accessibility-mode"
              checked={accessibilityMode}
              onCheckedChange={setAccessibilityMode}
            />
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Prioritize routes that are wheelchair-friendly. (Note: This is a
            demonstration feature.)
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
