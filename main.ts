// Three-word outage alert, parenthetical reason attached.
// The rollback worked perfectly. That was the problem: back to the bug.
import { mkdirSync, writeFileSync } from "node:fs";

const text = "Rollback Rolled Back (straight into the bug we were escaping)";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(text);
