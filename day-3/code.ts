import * as fs from "fs";
import { fileURLToPath } from "url";
import { dirname } from "path";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const getSquares = (input: string) => {
  // Create 2D array
  const forest = [];
  const rows = input.trim().split("\n");
  const height = rows.length;
  for (const row of rows) {
    const positions = row.split("");
    forest.push(positions);
  }

  let squares = 0;
  for (let y = 0; y < forest.length; y++) {
    const row = forest[y]!;
    for (let leftX = 0; leftX < row.length; leftX++) {
      if (row[leftX] === "#") {
        // Potential top left corner
        for (let rightX = leftX + 1; rightX < row.length; rightX++) {
          if (row[rightX] !== "#") continue; // No top right corner
          const squareSize = rightX - leftX;
          const bottomY = y + squareSize;
          if (bottomY >= height) continue; // Potential squares can't fit
          if (forest[bottomY]![leftX] !== "#") continue; // No bottom left corner
          if (forest[bottomY]![rightX] !== "#") continue; // No bottom right corner
          squares++;
        }
      }
    }
  }
  return squares;
};

// Test
const tests = fs
  .readFileSync(__dirname + "/test.txt")
  .toString()
  .split("=");
for (const test of tests) {
  const answer = Number.parseInt(test.slice(0, 2));
  const squares = getSquares(test.slice(2));
  console.log(answer === squares);
}

// Real
const input = fs.readFileSync(__dirname + "/input.txt");
const squares = getSquares(input.toString());
console.log(squares);
