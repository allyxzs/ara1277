import type { Item } from "./core.ts";
export function graficoSvg(items: Item[]): string {
  let s = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 900 500\">\n";
  s += "<rect width=\"900\" height=\"500\" fill=\"#180b04\"/>\n";
  s += "<text x=\"40\" y=\"48\" font-family=\"sans-serif\" font-size=\"28\" font-weight=\"bold\" fill=\"#fff7ed\">ARA 1277 — Internal Training Dashboard</text>\n";
  items.slice(0, 6).forEach((it, i) => {
    const y = 84 + i * 62;
    const w = Math.min(520, Math.round(it.score * 5.2));
    s += "<text x=\"40\" y=\"" + y + "\" font-family=\"sans-serif\" font-size=\"17\" fill=\"#ddbda8\">" + it.name.slice(0, 44) + "</text>\n";
    s += "<rect x=\"40\" y=\"" + (y + 8) + "\" width=\"520\" height=\"16\" rx=\"8\" fill=\"#ffffff22\"/>\n";
    s += "<rect x=\"40\" y=\"" + (y + 8) + "\" width=\"" + w + "\" height=\"16\" rx=\"8\" fill=\"#fb923c\"/>\n";
    s += "<text x=\"580\" y=\"" + (y + 22) + "\" font-family=\"sans-serif\" font-size=\"18\" font-weight=\"bold\" fill=\"#fb923c\">" + it.score.toFixed(1) + "</text>\n";
  });
  return s + "</svg>\n";
}
