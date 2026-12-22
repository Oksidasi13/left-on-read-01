import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, I read it three days ago and answered you out loud to the hallway; the hallway has since left us both on read.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
