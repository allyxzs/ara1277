import { createServer } from "node:http";
import type { IncomingMessage, ServerResponse } from "node:http";
import { analyze, DEMO } from "./core.ts";
import { PAGINA } from "./pagina.ts";
function json(res: ServerResponse, code: number, v: unknown): void {
  res.writeHead(code, { "Content-Type": "application/json" });
  res.end(JSON.stringify(v));
}
export function handler(req: IncomingMessage, res: ServerResponse): void {
  const url = req.url || "/";
  if (req.method === "GET" && url === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(PAGINA);
  } else if (req.method === "GET" && url === "/api/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end('{"ok":true,"agente":"ara1277","porta":12770}');
  } else if (req.method === "GET" && url === "/api/demo") {
    json(res, 200, analyze(DEMO));
  } else if (req.method === "POST" && url === "/api/panel") {
    let body = "";
    req.on("data", (c) => { body += c; });
    req.on("end", () => {
      try { json(res, 200, analyze(JSON.parse(body).months)); }
      catch (e) { json(res, 400, { error: String(e) }); }
    });
  } else json(res, 404, { error: "not found" });
}
export function serve(): void {
  createServer(handler).listen(12770, "127.0.0.1", () =>
    console.log("ARA 1277 at http://127.0.0.1:12770"));
}
