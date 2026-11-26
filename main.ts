// Worst Superpower — one line about the worst superpower to
// have. make.fun entry for
// u-suroto-worst-superpower-461dcdbe.
// Writes the line, one line, to /output/entry.txt.
//
// The superpower is the worst because it is useless and
// unavoidable: knowing what everyone thinks about you — only
// the unflattering parts. The owner never uses it, because it
// uses the owner daily. The power is a curse with a schedule.

import * as fs from "node:fs";

const line =
  "My superpower: knowing what everyone thinks about me — only the unflattering parts. I never use it. It uses me daily.";

const LIMIT = 140;

if (line.length < 1 || line.length > LIMIT) {
  throw new Error(`line must be 1-${LIMIT} characters; got ${line.length}`);
}
if (line.trim() === "" || line.includes("\n")) {
  throw new Error("line must be a single non-blank line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote /output/entry.txt (${line.length} characters)`);
console.log(line);
