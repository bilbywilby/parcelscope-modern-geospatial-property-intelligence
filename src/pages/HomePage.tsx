import React from "react";
import { Sparkles, History, Search as SearchIcon, Info } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CommandMenu } from "@/components/ui/command-menu";
import { LogViewer } from "@/components/LogViewer";
import { ParcelCard } from "@/components/ParcelCard";
import { Toaster, toast } from "sonner";
import { api } from "@/lib/api-client";
import { formatDistanceToNow } from "date-fns";
export function HomePage() {
  const [currentResult, setCurrentResult] = React.useState<any>(null);
  const [currentLogs, setCurrentLogs] = React.useState<any[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [history, setHistory] = React.useState<any[]>([]);
  const fetchHistory = React.useCallback(async () => {
    try {
      const data = await api<any>("/api/logs");
      setHistory(data.items || []);
    } catch (e) {
      console.error("Failed to fetch history", e);
    }
  }, []);
  React.useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);
  const handleSearch = async (address: string) => {
    setIsLoading(true);
    setCurrentResult(null);
    setCurrentLogs([{ level: 'INFO', message: `Initializing search for: ${address}`, timestamp: Date.now() }]);
    try {
      const response = await api<any>("/api/search", {
        method: "POST",
        body: JSON.stringify({ address })
      });
      setCurrentResult(response.result);
      setCurrentLogs(response.logs);
      toast.success("Property found successfully");
      fetchHistory();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      toast.error(msg);
      // We might still have logs even on failure from the partial creation in backend
      fetchHistory();
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-background selection:bg-orange-500/30">
      <ThemeToggle />
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <div className="flex flex-col items-center text-center space-y-8 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs font-bold uppercase tracking-widest animate-fade-in">
            <Sparkles className="h-3 w-3" />
            Intelligence Engine v1.0
          </div>
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-display font-black tracking-tight text-foreground">
              Parcel<span className="text-gradient">Scope</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Real-time geospatial property intelligence. Query ArcGIS layers via serverless edge logic.
            </p>
          </div>
          <CommandMenu onSearch={handleSearch} isLoading={isLoading} />
        </div>
        {/* Results Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {currentResult ? (
              <ParcelCard data={currentResult} />
            ) : !isLoading && (
              <div className="h-full flex flex-col items-center justify-center p-12 border-2 border-dashed border-border rounded-xl bg-muted/20 opacity-50">
                <SearchIcon className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-lg font-medium">Search for an address to view records</p>
                <p className="text-sm text-muted-foreground">Results will populate here</p>
              </div>
            )}
            <LogViewer logs={currentLogs} />
          </div>
          {/* Sidebar - History */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 font-bold uppercase tracking-widest text-xs text-muted-foreground">
              <History className="h-4 w-4" />
              Recent Queries
            </div>
            <div className="space-y-3">
              {history.length === 0 ? (
                <p className="text-sm text-muted-foreground italic">No search history found.</p>
              ) : (
                history.map((item) => (
                  <div 
                    key={item.id} 
                    className="p-3 rounded-lg border border-border bg-card hover:bg-accent/50 cursor-pointer transition-colors group"
                    onClick={() => {
                      setCurrentResult(item.result);
                      setCurrentLogs(item.logs);
                    }}
                  >
                    <p className="text-sm font-semibold truncate group-hover:text-primary transition-colors">
                      {item.query}
                    </p>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-[10px] text-muted-foreground">
                        {formatDistanceToNow(item.timestamp)} ago
                      </span>
                      <div className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        item.result ? "bg-emerald-500" : "bg-red-500"
                      )} />
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="p-4 rounded-xl bg-orange-500/5 border border-orange-500/20">
              <div className="flex items-center gap-2 text-orange-600 dark:text-orange-400 font-bold text-xs mb-2">
                <Info className="h-3 w-3" />
                SYSTEM STATUS
              </div>
              <p className="text-2xs text-muted-foreground leading-relaxed">
                Edge Nodes: 100% Operational<br />
                ArcGIS Connector: Optimal<br />
                Geocoding Latency: 142ms
              </p>
            </div>
          </div>
        </div>
      </div>
      <Toaster richColors position="top-center" />
    </div>
  );
}