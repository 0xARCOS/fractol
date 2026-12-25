// Genera docs/index.html: compila mandatory/src a WebAssembly (hace falta
// clang) y lo mete, con tipografías y dibujos, en template.html.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url)), root = dirname(here);

export function compile() {
  const dir = mkdtempSync(join(tmpdir(), "fractol-")), out = join(dir, "fractol.wasm");
  const inc = join(here, "wasm/inc"), src = join(root, "mandatory/src");
  try {
    execFileSync("clang", ["--target=wasm32", "-O3", "-nostdlib", "-ffreestanding", "-fno-builtin",
      "-Wall", "-Wextra", "-Werror", "-isystem", inc, "-I", inc, "-I", join(root, "mandatory/includes"),
      "-I", join(here, "wasm/minilibx-linux"), "-Wl,--no-entry", "-Wl,--strip-all", "-Wl,--allow-undefined",
      ...["orbit_ptr", "image_ptr", "window", "orbit", "picture", "get_lorenz_color"].map(f => `-Wl,--export=${f}`),
      "-o", out, join(here, "wasm/bridge.c"),
      ...["lorenz", "julia", "mandelbrot", "render"].map(f => join(src, f + ".c"))], { stdio: "inherit" });
    return readFileSync(out);
  } finally { rmSync(dir, { recursive: true }); }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const wasm = compile();
  const page = readFileSync(join(here, "template.html"), "utf8")
    .replace(/FONT_([a-z]+-?[a-z-]*-\d+)/g, (_, f) => readFileSync(join(here, `fonts/${f}.woff2`)).toString("base64"))
    .replace("/*DRAW*/", () => readFileSync(join(here, "draw.js"), "utf8"))
    .replace("WASM_BASE64", () => wasm.toString("base64"));
  mkdirSync(join(root, "docs"), { recursive: true });
  writeFileSync(join(root, "docs/index.html"), page);
  console.log(`docs/index.html: ${Math.round(page.length / 1024)} KB (programa en C: ${wasm.length} bytes)`);
}
