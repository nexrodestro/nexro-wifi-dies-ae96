// Notes Marked Loading
// Analog protocol: when the Wi-Fi dies, recreate the digital ritual
// physically, including the three-minute loading delay.
import { mkdirSync, writeFileSync } from "node:fs";

// The plan, then the ritual delay that makes it authentic.
const plan = "We'll slide notes under doors marked 'loading'";
const ritual = "and wait three minutes before reading them, for authenticity.";
const line = `${plan} ${ritual}`;

if (line.length < 1 || line.length > 240 || line.includes("\n")) {
  throw new Error(`line breaks the gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(`wrote /output/entry.txt (${line.length} chars)`);
