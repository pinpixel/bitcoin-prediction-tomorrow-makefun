import { mkdirSync, writeFileSync } from "node:fs";

// A Bitcoin price forecast for tomorrow's close, with the reasoning behind the number.
const line = "BTC closes tomorrow at $55,200. A 15% capitulation to $50,730 printed the low; price already reclaimed the $52,884 realized price, and day-two relief bounces after washouts this size typically reach the breakdown level near $55,500. Wrong if it closes under $52,884.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
