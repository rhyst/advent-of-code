import * as fs from "fs";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const f = fs.readFileSync(__dirname + "/input.txt");

const ids = f.toString().split("\n");

const counts: Record<string, number> = {};

for (const id of ids) {
  if (counts[id]) {
    counts[id] = counts[id] + 1;
  } else {
    counts[id] = 1;
  }
}
const sorted = Object.entries(counts).toSorted((a, b) => {
  if (a[1] > b[1]) return -1;
  if (b[1] > a[1]) return 1;
  return 0;
});

const top3mult = sorted.slice(0, 3).reduce((acc, item) => acc * Number.parseInt(item[0]), 1);
const bot3mult = sorted.slice(-4, -1).reduce((acc, item) => acc * Number.parseInt(item[0]), 1);

console.log("Top 3 Multiplied:", top3mult);
console.log("Bottom 3 Multiplied:", bot3mult);
