import {readFileSync} from "node:fs";
import {pathToFileURL} from "node:url";

export function run(input) {
  function distance(left, right) {
    const a = [...left], b = [...right];
    let previous = Array.from({length: b.length + 1}, (_, index) => index);
    for (const [index, letter] of a.entries()) {
      const current = [index + 1];
      for (const [column, other] of b.entries()) {
        current.push(Math.min(current[column] + 1, previous[column + 1] + 1,
          previous[column] + Number(letter !== other)));
      }
      previous = current;
    }
    return previous[b.length];
  }
  return input.terms.map(term => [term, distance(input.query, term)]).sort((a, b) => a[1] - b[1]);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length !== 3) throw new Error("Usage: node index.mjs INPUT.json");
    const input = JSON.parse(readFileSync(process.argv[2], "utf8"));
    console.log(JSON.stringify(run(input), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
