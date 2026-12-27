const { readdirSync, readFileSync, writeFileSync, chmodSync } = require("fs");
const { MAKEFUN_INPUT_DIR: input = "/input", MAKEFUN_OUTPUT_DIR: output = "/output" } = process.env;
const name = readdirSync(input)[0];
const data = readFileSync(input + "/" + name);
const swapped = data.map((byte) => {
  const letter = byte | 32;
  return letter >= 97 && letter <= 122 ? byte ^ 32 : byte;
});
const outputPath = output + "/" + name.replace(".in", ".out");
writeFileSync(outputPath, swapped, { mode: 0o644 });
chmodSync(outputPath, 0o644);
