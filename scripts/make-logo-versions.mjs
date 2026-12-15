/**
 * Genera en marca/logos/ las 4 versiones del logo para publicidad:
 *  - fondo-negro: el logo oficial completo sobre negro (PNG, sin pérdida).
 *  - sin-fondo-para-fondos-oscuros: transparente y fiel al original. El color
 *    se des-mezcla del negro (rgb / alfa), así sobre negro queda idéntico y
 *    sobre otros fondos oscuros no pierde brillo. (public/logo-transparent.png,
 *    el de la web, no se des-mezcla y se ve un poco más apagado.)
 *  - fondo-blanco y sin-fondo-para-fondos-claros: "IMPACTO" y el slogan pasan
 *    de plateado a azul marino, "LÁSER" se oscurece un poco y el haz y el
 *    destello quedan en un solo azul, con la intensidad de la luz como opacidad.
 *
 * Todo sale de public/logo.jpg (el logo oficial, con los acentos corregidos).
 * Las versiones sin fondo se recortan al borde del logo.
 *
 * Uso:  npm i sharp --no-save && node scripts/make-logo-versions.mjs
 */
import { mkdirSync } from "node:fs";
import sharp from "sharp";

const SRC = "public/logo.jpg";
const OUT = "marca/logos";
const NAME = "IMPACTO-LASER-logo";

const { data: rgb, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const px = W * H;

// Mismo recorte que make-logo-transparent.mjs: alfa = canal máximo, recorte del borde vacío.
const webAlpha = Buffer.alloc(px * 4);
for (let p = 0; p < px; p++) {
  const m = Math.max(rgb[p * 3], rgb[p * 3 + 1], rgb[p * 3 + 2]);
  webAlpha.set([rgb[p * 3], rgb[p * 3 + 1], rgb[p * 3 + 2], m < 16 ? 0 : m], p * 4);
}
const trim = await sharp(webAlpha, { raw: { width: W, height: H, channels: 4 } })
  .trim({ threshold: 12 }).raw().toBuffer({ resolveWithObject: true });
const box = { left: -trim.info.trimOffsetLeft, top: -trim.info.trimOffsetTop, width: trim.info.width, height: trim.info.height };

// ── Para fondos oscuros: fiel al original ───────────────────────────────────
const dark = Buffer.alloc(px * 4);
for (let p = 0; p < px; p++) {
  const m = Math.max(rgb[p * 3], rgb[p * 3 + 1], rgb[p * 3 + 2]);
  if (m < 16) continue;
  for (let c = 0; c < 3; c++) dark[p * 4 + c] = Math.min(255, Math.round((rgb[p * 3 + c] * 255) / m));
  dark[p * 4 + 3] = m;
}

// ── Para fondos claros ─────────────────────────────────────────────────────
// Zonas medidas sobre el logo recortado de 848x284 que arranca en (216, 267) del
// JPG (public/logo-transparent.png). Fijas a ese origen: el recorte que calcula
// este script puede correrse un píxel según el ruido del JPG.
const ZONES_ORIGIN = [216, 267];
const NAVY = [12, 26, 51], STEEL = [44, 62, 90], BLUE_DARK = [20, 82, 184], GLOW = [40, 125, 245];
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = (e0, e1, v) => { const t = clamp((v - e0) / (e1 - e0)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const rect = (x, y, x0, y0, x1, y1, f = 2) =>
  smooth(x0 - f, x0 + f, x) * (1 - smooth(x1 - f, x1 + f, x)) * smooth(y0 - f, y0 + f, y) * (1 - smooth(y1 - f, y1 + f, y));
// El haz: recta que va de abajo a la izquierda hasta el destello.
const streakDist = (x, y) => Math.abs(y - (241 - 0.218 * (x - 95))) / Math.sqrt(1 + 0.218 ** 2);
const FLARE = [667, 107];

const light = Buffer.alloc(px * 4);
for (let Y = 0; Y < H; Y++) {
  for (let X = 0; X < W; X++) {
    const p = Y * W + X;
    const c = [rgb[p * 3], rgb[p * 3 + 1], rgb[p * 3 + 2]];
    const V = Math.max(...c);
    if (V < 16) continue;
    const x = X - ZONES_ORIGIN[0], y = Y - ZONES_ORIGIN[1];
    const white = clamp((0.32 - (V - Math.min(...c)) / V) / 0.32); // 1 = blanco/plateado
    const L = (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255;

    // Luz (haz, destello, halos): un solo azul, la intensidad pasa a la opacidad.
    let col = GLOW;
    let a = Math.pow(clamp((V - 16) / 239), 1.15);

    const nearStreak = (1 - smooth(3, 7, streakDist(x, y))) * (x < 690 ? 1 : 0);
    const nearFlare = 1 - smooth(12, 22, Math.hypot(x - FLARE[0], y - FLARE[1]));
    const notGlow = 1 - Math.max(nearStreak, nearFlare);

    // "IMPACTO" y el slogan: azul marino opaco, con el sombreado metálico invertido.
    const silver = Math.max(rect(x, y, 55, 90, 662, 163), rect(x, y, 80, 248, 792, 284)) * notGlow * white;
    if (silver > 0) {
      col = mix(col, mix(NAVY, STEEL, clamp((0.95 - L) / 0.45)), silver);
      a += (smooth(16, 110, V) - a) * silver;
    }
    // "LÁSER": el mismo azul, más profundo para que contraste sobre blanco.
    const blueText = rect(x, y, 420, 178, 722, 229) * notGlow * (1 - white) * smooth(60, 120, V);
    if (blueText > 0) {
      col = mix(col, mix(c, BLUE_DARK, 0.45), blueText);
      a += (smooth(16, 110, V) - a) * blueText;
    }
    light.set([...col.map(Math.round), Math.round(clamp(a) * 255)], p * 4);
  }
}

mkdirSync(OUT, { recursive: true });
const raw = (buf) => sharp(buf, { raw: { width: W, height: H, channels: 4 } });
const files = [
  [`${NAME}-fondo-negro.png`, sharp(rgb, { raw: { width: W, height: H, channels: 3 } })],
  [`${NAME}-sin-fondo-para-fondos-oscuros.png`, raw(dark).extract(box)],
  [`${NAME}-fondo-blanco.png`, sharp({ create: { width: W, height: H, channels: 3, background: "#ffffff" } })
    .composite([{ input: await raw(light).png().toBuffer() }])],
  [`${NAME}-sin-fondo-para-fondos-claros.png`, raw(light).extract(box)],
];
for (const [file, img] of files) {
  const r = await img.png({ compressionLevel: 9 }).toFile(`${OUT}/${file}`);
  console.log(`✓ ${OUT}/${file} — ${r.width}x${r.height}, ${(r.size / 1024).toFixed(0)}KB`);
}
