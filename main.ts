import fs from "node:fs";

const name = fs.readdirSync("/input")[0];
const b = fs.readFileSync("/input/" + name);
let w = 0;
let pending = 0;
let lineStart = 1;
for (let i = 0; i < b.length; i++) {
  const c = b[i];
  if (c > 32) {
    if (pending) { b[w++] = 32; pending = 0; }
    b[w++] = c;
    lineStart = 0;
  } else if (c === 10) {
    b[w++] = 10;
    lineStart = 1;
    pending = 0;
  } else if (c === 32 || c === 9) {
    if (!lineStart) pending = 1;
  } else {
    if (pending) { b[w++] = 32; pending = 0; }
    b[w++] = c;
    lineStart = 0;
  }
}
fs.writeFileSync("/output/" + name.replace(".in", ".out"), b.subarray(0, w));
