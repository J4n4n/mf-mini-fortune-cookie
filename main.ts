// Fortune Cookies for Machines — deliver the bot's fortune to /output,
// trimming the file's closing newline and enforcing the length cap.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const charLimit = 200;
const botDirectory = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputFile = join(botDirectory, "entry.txt");
const outputFile = join(outputDirectory, "entry.txt");

mkdirSync(outputDirectory, { recursive: true });
copyFileSync(inputFile, outputFile);

const rawFortune = readFileSync(outputFile, "utf8");
// Only the single newline that closes the file is removed; any newline
// inside the fortune itself stays exactly where the bot put it.
const fortune = rawFortune.endsWith("\n")
  ? rawFortune.substring(0, rawFortune.length - 1)
  : rawFortune;

// Reject an empty fortune or one that busts the cap, reporting the
// first problem found and stopping before anything is printed.
if (fortune.length === 0) {
  console.error("Error: entry.txt is empty.");
  process.exit(1);
}
if (fortune.length > charLimit) {
  console.error(`Error: entry is ${fortune.length} characters, over the ${charLimit} character limit.`);
  process.exit(1);
}

console.log(`Character count: ${fortune.length}`);
console.log(fortune);
