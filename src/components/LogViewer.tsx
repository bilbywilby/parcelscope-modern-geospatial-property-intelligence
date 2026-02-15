import React from "react";
import { Terminal, Clock, Activity } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
interface LogEntry {
  level: 'INFO' | 'WARN' | 'ERROR';
  message: string;
  timestamp: number;
  duration?: number;
}
interface LogViewerProps {
  logs: LogEntry[];
  className?: string;
}
export function LogViewer({ logs, className }: LogViewerProps) {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);
  return (
    <div className={cn("flex flex-col h-[300px] bg-slate-950 rounded-lg border border-slate-800 overflow-hidden font-mono text-sm", className)}>
      <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center gap-2 text-slate-400">
          <Terminal className="h-4 w-4" />
          <span className="text-xs font-bold uppercase tracking-wider">System Audit Log</span>
        </div>
        <div className="flex gap-2">
          <div className="h-2 w-2 rounded-full bg-red-500" />
          <div className="h-2 w-2 rounded-full bg-yellow-500" />
          <div className="h-2 w-2 rounded-full bg-green-500" />
        </div>
      </div>
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
        {logs.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-600 gap-2 opacity-50">
            <Activity className="h-8 w-8" />
            <p>Waiting for system events...</p>
          </div>
        ) : (
          logs.map((log, i) => (
            <div key={i} className="flex gap-3 group">
              <span className="text-slate-600 shrink-0">
                {format(log.timestamp, "HH:mm:ss.SSS")}
              </span>
              <span className={cn(
                "font-bold shrink-0 w-12",
                log.level === 'INFO' ? "text-blue-400" :
                log.level === 'WARN' ? "text-yellow-400" : "text-red-400"
              )}>
                [{log.level}]
              </span>
              <span className="text-slate-300">
                {log.message}
                {log.duration !== undefined && (
                  <span className="text-slate-500 ml-2 italic">
                    ({log.duration}ms)
                  </span>
                )}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}