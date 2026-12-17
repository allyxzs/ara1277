import { readFileSync, writeFileSync } from "node:fs";
import { analyze, DEMO } from "./core.ts";
import type { Result } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";
function printResult(r: Result, lang: string): void {
  const title = lang === "pt" ? "Painel de Treinamento Interno" : lang === "es" ? "Panel de Capacitación Interna" : "Internal Training Dashboard";
  console.log("ARA 1277 — " + title + " (reference date 2026-12-17)");
  console.log("total_hours=" + r.summary.m1 + " completions=" + r.summary.m2 + " hours_goal=" + r.summary.m3 + "% completions_goal=" + r.summary.m4 + "%");
  for (const it of r.items) console.log("- [" + it.status + "] " + it.name + " — " + it.detail + " (score " + it.score + ")");
}
const args = process.argv.slice(2);
let lang = "en"; const pos: string[] = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--lang" && i + 1 < args.length) lang = args[++i]; else pos.push(args[i]);
}
const cmd = pos[0] || "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1277 1.0.0");
  else if (cmd === "demo") printResult(analyze(DEMO), lang);
  else if (cmd === "panel") {
    if (!pos[1]) throw new Error("usage: ara1277 panel <file.json>");
    printResult(analyze(JSON.parse(readFileSync(pos[1], "utf-8")).months), lang);
  } else if (cmd === "grafico") {
    const svg = graficoSvg(analyze(DEMO).items);
    if (pos[1]) writeFileSync(pos[1], svg); else process.stdout.write(svg);
  } else if (cmd === "serve") serve();
  else { console.error("usage: ara1277 [demo|panel <file>|grafico [path]|serve|--version] [--lang en|pt|es]"); process.exit(2); }
} catch (e) { console.error("error: " + String(e)); process.exit(1); }
