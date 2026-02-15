import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, User, Hash, Calendar, DollarSign, Code, Info } from "lucide-react";
import { cn } from "@/lib/utils";
interface ParcelData {
  address: string;
  lat: number;
  lon: number;
  formatted: {
    owner?: string;
    parcelId?: string;
    assessedValue?: string;
    yearBuilt?: string;
  };
  arcgisData?: any;
}
export function ParcelCard({ data }: { data: ParcelData }) {
  const [showRaw, setShowRaw] = React.useState(false);
  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="overflow-hidden border-2 border-primary/10 shadow-xl">
        <div className="h-2 bg-gradient-to-r from-blue-500 via-orange-500 to-red-500" />
        <CardHeader className="pb-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <CardTitle className="text-2xl font-bold flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                Property Record
              </CardTitle>
              <CardDescription className="text-base">
                {data.address}
              </CardDescription>
            </div>
            <Badge variant="outline" className="text-2xs font-mono">
              {data.lat.toFixed(4)}, {data.lon.toFixed(4)}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-border/50">
                <User className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Owner of Record</p>
                  <p className="font-semibold">{data.formatted.owner || "N/A"}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-border/50">
                <Hash className="h-5 w-5 text-orange-500" />
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Parcel ID / APN</p>
                  <p className="font-mono font-semibold">{data.formatted.parcelId || "N/A"}</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-border/50">
                <DollarSign className="h-5 w-5 text-emerald-500" />
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Assessed Value</p>
                  <p className="font-semibold text-lg text-emerald-600 dark:text-emerald-400">
                    {data.formatted.assessedValue || "N/A"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-border/50">
                <Calendar className="h-5 w-5 text-purple-500" />
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Year Built</p>
                  <p className="font-semibold">{data.formatted.yearBuilt || "N/A"}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button 
              onClick={() => setShowRaw(!showRaw)}
              className="flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              <Code className="h-3 w-3" />
              {showRaw ? "Hide Raw JSON" : "View Raw ArcGIS Data"}
            </button>
          </div>
        </CardContent>
      </Card>
      {showRaw && (
        <div className="p-4 bg-slate-950 rounded-lg border border-slate-800 font-mono text-xs overflow-x-auto animate-in slide-in-from-top-2">
          <pre className="text-slate-400">
            {JSON.stringify(data.arcgisData, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}