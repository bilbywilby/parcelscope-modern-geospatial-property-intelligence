import { Hono } from "hono";
import type { Env } from './core-utils';
import { SearchLogEntity, LogEntry } from "./entities";
import { fetchParcel } from "./parcel-service";
import { ok, bad, isStr } from './core-utils';
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  app.post('/api/search', async (c) => {
    const { address } = (await c.req.json()) as { address?: string };
    if (!isStr(address)) return bad(c, 'Address is required');
    const logs: LogEntry[] = [];
    const log = (entry: Omit<LogEntry, 'timestamp'>) => {
      logs.push({ ...entry, timestamp: Date.now() });
    };
    try {
      const result = await fetchParcel(address, log);
      const searchId = crypto.randomUUID();
      const searchRecord = await SearchLogEntity.create(c.env, {
        id: searchId,
        query: address,
        result,
        logs,
        timestamp: Date.now()
      });
      return ok(c, searchRecord);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      log({ level: 'ERROR', message: `Search failed: ${errorMsg}` });
      const failedRecord = await SearchLogEntity.create(c.env, {
        id: crypto.randomUUID(),
        query: address,
        result: null,
        logs,
        timestamp: Date.now()
      });
      return bad(c, errorMsg);
    }
  });
  app.get('/api/logs', async (c) => {
    const page = await SearchLogEntity.list(c.env, null, 20);
    // Sort by timestamp descending
    page.items.sort((a, b) => b.timestamp - a.timestamp);
    return ok(c, page);
  });
}