import { copyFile, cp, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = join(root, "dist");
const pages = [
  "index.html", "ginecologia.html", "faq.html", "articulos.html",
  "agenda.html", "login.html", "admin.html", "citas.html"
];

await mkdir(output, { recursive: true });
for (const file of [...pages, "app.js", "styles.css"]) {
  await copyFile(join(root, file), join(output, file));
}
await cp(join(root, "assets"), join(output, "assets"), { recursive: true });
