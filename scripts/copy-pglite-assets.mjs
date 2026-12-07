import { copyFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

const destDir = ".vercel/output/functions/__server.func/_libs";
const srcDir = "node_modules/@electric-sql/pglite/dist";
await mkdir(destDir, { recursive: true });
for (const name of ["pglite.data", "pglite.wasm", "initdb.wasm"]) {
  await copyFile(join(srcDir, name), join(destDir, name));
}
