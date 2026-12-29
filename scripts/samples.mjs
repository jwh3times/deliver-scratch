// Writes samples/samples.md: what a few functions return for one line of text.

import { writeFileSync } from "node:fs";

import { banner } from "../src/banner.mjs";
import { capitalize } from "../src/capitalize.mjs";
import { kebabCase } from "../src/kebabCase.mjs";
import { swapCase } from "../src/swapCase.mjs";

const text = "small string functions";
const lines = [capitalize, kebabCase, swapCase].map((fn) => `- \`${fn.name}\`: ${fn(text)}`);
// Several lines, so it goes in a code block of its own.
lines.push(`- \`banner\`, 30 wide:\n\n\`\`\`text\n${banner(text, 30)}\n\`\`\``);
writeFileSync("samples/samples.md", `# Samples\n\n${lines.join("\n")}\n`);
