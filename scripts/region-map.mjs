// Turns projected GeoJSON regions (read on stdin) into data/maps/<country>.json:
// { width, height, paths: { <region code>: "<SVG path>" } }, in integer units, the longest side `size` long.
// Usage: mapshaper ... -o - format=geojson | node scripts/region-map.mjs <code field> <size> > data/maps/xx.json
// See README.md ("Deployment map") for the full command.
import { readFileSync } from "node:fs";

const [field, size] = [process.argv[2], Number(process.argv[3])];
const { features } = JSON.parse(readFileSync(0, "utf8"));
const rings = (g) => (g.type === "Polygon" ? g.coordinates : g.coordinates.flat());

const all = features.flatMap((f) => rings(f.geometry).flat());
const [minX, maxX] = [Math.min(...all.map((p) => p[0])), Math.max(...all.map((p) => p[0]))];
const [minY, maxY] = [Math.min(...all.map((p) => p[1])), Math.max(...all.map((p) => p[1]))];
const scale = size / Math.max(maxX - minX, maxY - minY);

const paths = {};
for (const f of features) {
  let d = "";
  for (const ring of rings(f.geometry)) {
    let last = null;
    let part = "";
    let points = 0;
    for (const [x, y] of ring) {
      const p = [Math.round((x - minX) * scale), Math.round((maxY - y) * scale)];
      if (!last) part = `M${p[0]} ${p[1]}`;
      else if (p[0] === last[0] && p[1] === last[1]) continue;
      else part += `l${p[0] - last[0]} ${p[1] - last[1]}`;
      last = p;
      points++;
    }
    // Islets that shrink to a dot or a line at this scale are dropped
    if (points > 3) d += part + "z";
  }
  paths[f.properties[field]] = d;
}

const width = Math.ceil((maxX - minX) * scale) + 1;
const height = Math.ceil((maxY - minY) * scale) + 1;
process.stdout.write(JSON.stringify({ width, height, paths }) + "\n");
