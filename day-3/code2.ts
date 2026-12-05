import * as fs from "fs";
import { fileURLToPath } from "url";
import { dirname } from "path";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const getSquares = (input: string) => {
  // Create 2D array
  const forest: string[][] = [];
  const rows = input.trim().split("\n");
  for (const row of rows) {
    const positions = row.split("");
    forest.push(positions);
  }

  // Get coords of all trees
  const allTrees: { x: number; y: number }[] = [];
  for (let y = 0; y < forest.length; y++) {
    const row = forest[y]!;
    for (let x = 0; x < row.length; x++) {
      if (forest[y]![x]! === "#") {
        allTrees.push({ x, y });
      }
    }
  }

  const seen = new Set();
  let squares = 0;
  // Find pairs of trees and see if there are trees at other corners
  for (const treeA of allTrees) {
    for (const treeB of allTrees) {
      if (treeA.x === treeB.x && treeA.y === treeB.y) continue; // same tree
      const vecAtoB = { x: treeB.x - treeA.x, y: treeB.y - treeA.y };
      const vecBtoC = { x: vecAtoB.y, y: -1 * vecAtoB.x };
      const treeC = { x: treeB.x + vecBtoC.x, y: treeB.y + vecBtoC.y };
      if (forest[treeC.y]?.[treeC.x] !== "#") continue; // no third corner
      const vecCtoD = { x: vecBtoC.y, y: -1 * vecBtoC.x };
      const treeD = { x: treeC.x + vecCtoD.x, y: treeC.y + vecCtoD.y };
      if (forest[treeD.y]?.[treeD.x] !== "#") continue; // no fourth corner

      // Check if seen
      const corners = [treeA, treeB, treeC, treeD]
        .toSorted((i, j) => i.x - j.x)
        .toSorted((i, j) => i.y - j.y);
      const cornersKey = JSON.stringify(corners);
      if (!seen.has(cornersKey)) {
        seen.add(cornersKey);
        squares++;
      }
    }
  }
  return squares;
};

// Test
const tests = fs
  .readFileSync(__dirname + "/test2.txt")
  .toString()
  .split("=");
let testNum = 0;
for (const test of tests) {
  console.log("Test ", testNum++);
  const answer = Number.parseInt(test.slice(0, 3));
  const squares = getSquares(test.slice(3));
  console.log(answer, squares, answer === squares);
}

// Real;
const input = fs.readFileSync(__dirname + "/input.txt");
const squares = getSquares(input.toString());
console.log("Real");
console.log(squares);
