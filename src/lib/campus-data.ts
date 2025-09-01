import type { ComponentType } from "react";
import { Library, ParkingCircle, Coffee, Landmark, Building2 } from "lucide-react";

export interface BuildingData {
  id: string;
  name: string;
  abbreviation: string;
}

export interface PointOfInterestData {
  id: string;
  name: string;
  category: "library" | "parking" | "cafe" | "other";
  icon: ComponentType<{ className?: string }>;
}

export const buildings: BuildingData[] = [
  { id: "adm", name: "Administration Building", abbreviation: "ADM" },
  { id: "sci", name: "Science Hall", abbreviation: "SCI" },
  { id: "eng", name: "Engineering Complex", abbreviation: "ENG" },
  { id: "lib", name: "Main Library", abbreviation: "LIB" },
  { id: "art", name: "Arts & Humanities Hall", abbreviation: "ART" },
  { id: "gym", name: "Athletics Center", abbreviation: "GYM" },
  { id: "stu", name: "Student Union", abbreviation: "STU" },
  { id: "res", name: "Residence Hall A", abbreviation: "RES-A" },
];

export const pointsOfInterest: PointOfInterestData[] = [
  { id: "p1", name: "Main Library", category: "library", icon: Library },
  {
    id: "p2",
    name: "North Parking Deck",
    category: "parking",
    icon: ParkingCircle,
  },
  { id: "p3", name: "The Daily Grind Cafe", category: "cafe", icon: Coffee },
  {
    id: "p4",
    name: "South Parking Lot",
    category: "parking",
    icon: ParkingCircle,
  },
  { id: "p5", name: "Science Library", category: "library", icon: Library },
  { id: "p6", name: "Founders Statue", category: "other", icon: Landmark },
];

export const poiCategories = {
  library: { label: "Libraries", icon: Library },
  parking: { label: "Parking Lots", icon: ParkingCircle },
  cafe: { label: "Cafes", icon: Coffee },
};

export const allLocations = [
  ...buildings.map((b) => ({
    ...b,
    type: "Building" as const,
    icon: Building2,
  })),
  ...pointsOfInterest.map((p) => ({ ...p, type: "Point of Interest" as const })),
];
