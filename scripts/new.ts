// Usage: npm run new <number> <slug-or-url>
//   npm run new 1 two-sum
//   npm run new 1 https://leetcode.com/problems/two-sum/description/
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [numberArg, slugArg] = process.argv.slice(2);
if (!numberArg || !slugArg || !/^\d+$/.test(numberArg)) {
  console.error("Usage: npm run new <number> <slug-or-url>");
  process.exit(1);
}

const slug = slugArg.match(/problems\/([^/?#]+)/)?.[1] ?? slugArg.toLowerCase();
const num = Number(numberArg);
const dir = join(import.meta.dirname, "..", "src", `${String(num).padStart(4, "0")}-${slug}`);
if (existsSync(dir)) {
  console.error(`Already exists: ${dir}`);
  process.exit(1);
}

const words = slug.split("-");
const fnName = words.map((w, i) => (i === 0 ? w : w[0].toUpperCase() + w.slice(1))).join("");
const title = words.map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");

const solution = `// Replace this with the signature from LeetCode, then solve.
// Time O(?), space O(?).
export function ${fnName}() {}
`;

const test = `import { describe, it, expect } from "vitest";
import { ${fnName} } from "./solution";

type Case = [args: Parameters<typeof ${fnName}>, expected: ReturnType<typeof ${fnName}>];

const cases: Case[] = [
  // [[arg1, arg2], expected],
];

describe("${fnName}", () => {
  if (cases.length === 0) it.todo("add test cases");
  else
    it.each(cases)("%j -> %j", (args, expected) => {
      expect(${fnName}(...args)).toEqual(expected);
    });
});
`;

const readme = `# ${num}. ${title}

https://leetcode.com/problems/${slug}/

## Approach

`;

mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "solution.ts"), solution);
writeFileSync(join(dir, "solution.test.ts"), test);
writeFileSync(join(dir, "README.md"), readme);
console.log(`Created ${dir}`);
