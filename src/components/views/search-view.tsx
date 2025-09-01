"use client";

import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { allLocations } from "@/lib/campus-data";
import { Search } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

export function SearchView() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredLocations = useMemo(() => {
    const term = searchTerm.toLowerCase();
    if (!term) {
      return allLocations;
    }
    return allLocations.filter(
      (location) =>
        location.name.toLowerCase().includes(term) ||
        ("abbreviation" in location &&
          location.abbreviation.toLowerCase().includes(term))
    );
  }, [searchTerm]);

  return (
    <div className="flex h-full flex-col">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <Search />
            Search Campus Locations
          </CardTitle>
          <CardDescription>
            Search for buildings and points of interest by name or abbreviation.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="e.g., 'Science Hall' or 'LIB'"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      <ScrollArea className="mt-4 flex-grow">
        <div className="grid grid-cols-1 gap-4 pr-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredLocations.map((location) => (
            <Card key={location.id} className="transition-transform hover:scale-105">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <location.icon className="h-5 w-5 shrink-0 text-primary" />
                  {location.name}
                </CardTitle>
                <CardDescription>
                  {"abbreviation" in location && location.abbreviation
                    ? `${location.type} - ${location.abbreviation}`
                    : location.type}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
        {filteredLocations.length === 0 && (
          <div className="py-10 text-center text-muted-foreground">
            <p>No locations found for &quot;{searchTerm}&quot;</p>
          </div>
        )}
      </ScrollArea>
    </div>
  );
}
