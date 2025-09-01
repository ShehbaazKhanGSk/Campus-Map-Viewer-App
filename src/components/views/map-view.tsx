import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { RouteFinder } from "@/components/map/route-finder";

export function MapView() {
  return (
    <div className="grid h-full grid-cols-1 gap-4 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card className="h-full overflow-hidden shadow-lg">
          <CardContent className="h-full p-0">
            <Image
              src="https://picsum.photos/1200/900"
              alt="Campus Map"
              width={1200}
              height={900}
              className="h-full w-full object-cover"
              data-ai-hint="map campus"
              priority
            />
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-1">
        <RouteFinder />
      </div>
    </div>
  );
}
