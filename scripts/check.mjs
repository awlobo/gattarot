// Stops the build if content/tarot.md has a mistake.
import { readFileSync } from "node:fs";
import { parseDeck } from "../src/schema.ts";

const cards = parseDeck(readFileSync(new URL("../content/tarot.md", import.meta.url), "utf8"));
console.log(`content/tarot.md: ${cards.length} cartas`);
