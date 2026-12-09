import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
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
  const source = await readFile(join(root, file), "utf8");
  const content = source
    .replaceAll("jennydelgadocentroesteticalaser.adminlanzah.workers.dev", "jennydelgadoestetica.com")
    .replaceAll("dr-carazo-centro-laser.adminlanzah.workers.dev", "doctorcarazo.com");
  await writeFile(join(output, file), content);
}
await cp(join(root, "assets"), join(output, "assets"), { recursive: true });
