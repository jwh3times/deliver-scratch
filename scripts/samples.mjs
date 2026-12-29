// Writes samples/samples.md: what a few functions return for one line of text.

import { writeFileSync } from "node:fs";

import { capitalize } from "../src/capitalize.mjs";
import { kebabCase } from "../src/kebabCase.mjs";
import { swapCase } from "../src/swapCase.mjs";

const text = "small string functions";
const lines = [capitalize, kebabCase, swapCase].map((fn) => `- \`${fn.name}\`: ${fn(text)}`);
writeFileSync("samples/samples.md", `# Samples\n\n${lines.join("\n")}\n`);
