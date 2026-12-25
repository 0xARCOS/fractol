// Compara cada píxel del programa en C con la versión para el navegador.
import { execFileSync } from "node:child_process";
import { readFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { compile } from "./build.mjs";

const here = dirname(fileURLToPath(import.meta.url)), src = join(here, "../mandatory/src");
const dir = mkdtempSync(join(tmpdir(), "fractol-")), bin = join(dir, "fractol");
let bad = 0;
try {
  const { instance: { exports: e } } = await WebAssembly.instantiate(compile(), { env: { sin: Math.sin } });
  execFileSync("cc", ["-std=gnu17", "-Wall", "-Wextra", "-O2", "-I", join(src, "../includes"),
    "-I", join(here, "wasm/minilibx-linux"),
    ...["main", "init", "hooks", "julia", "mandelbrot", "lorenz", "render", "input"].map(f => join(src, f + ".c")),
    join(here, "native/mlx.c"), "-lm", "-o", bin], { stdio: "inherit" });
  for (const [type, name] of ["mandelbrot", "julia", "lorenz"].entries()) {
    const out = join(dir, name);
    execFileSync(bin, [name], { env: { OUT: out } });
    const native = readFileSync(out).subarray(-2400000);
    e.window(type);
    const web = new Uint32Array(e.memory.buffer, e.image_ptr(), 800000);
    let diff = 0;
    web.forEach((c, i) => { diff += c !== (native[i * 3] << 16 | native[i * 3 + 1] << 8 | native[i * 3 + 2]); });
    console.log(`${name}: ${diff} de 800000 píxeles distintos`);
    bad += diff;
  }
} finally { rmSync(dir, { recursive: true }); }
process.exit(bad ? 1 : 0);
