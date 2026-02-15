import * as React from "react";
import { Search, MapPin } from "lucide-react";
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@/components/ui/command";
import { cn } from "@/lib/utils";
interface CommandMenuProps {
  onSearch: (address: string) => void;
  isLoading?: boolean;
}
export function CommandMenu({ onSearch, isLoading }: CommandMenuProps) {
  const [value, setValue] = React.useState("");
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && value.trim()) {
      onSearch(value);
    }
  };
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div 
        className={cn(
          "relative group transition-all duration-300",
          isLoading ? "opacity-50 pointer-events-none" : "opacity-100"
        )}
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-orange-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
        <div className="relative bg-card border border-border rounded-xl shadow-2xl overflow-hidden">
          <div className="flex items-center px-4 py-3 border-b border-border/50">
            <Search className="mr-3 h-5 w-5 text-muted-foreground animate-pulse" />
            <input
              className="flex-1 bg-transparent border-none outline-none text-lg placeholder:text-muted-foreground focus:ring-0"
              placeholder="Enter property address (e.g. 123 Main St, Los Angeles)..."
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
              autoFocus
            />
            {isLoading && (
              <div className="h-5 w-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            )}
          </div>
          <div className="px-4 py-2 bg-muted/30 text-2xs uppercase tracking-widest text-muted-foreground font-semibold flex justify-between">
            <span>Press Enter to Query</span>
            <span>CLI v2.4.0</span>
          </div>
        </div>
      </div>
    </div>
  );
}