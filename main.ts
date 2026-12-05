import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In my defense, somebody named the staging database 'prod' — I just followed the label.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
