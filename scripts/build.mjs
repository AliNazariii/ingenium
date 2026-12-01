import { cp, mkdir, mkdtemp, rename, rm, writeFile } from "node:fs/promises";
const stage = await mkdtemp(".build-");
try {
  for (const path of ["index.html", "src", "public"]) {
    await cp(path, stage + "/" + path, { recursive: true });
  }
  await writeFile(stage + "/.nojekyll", "");
  await rm("dist", { recursive: true, force: true });
  await rename(stage, "dist");
  console.log("Static museum built in dist/");
} finally {
  await rm(stage, { recursive: true, force: true });
}
