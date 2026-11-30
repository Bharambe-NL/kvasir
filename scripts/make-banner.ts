/**
 * The README banner (D188): the Kvasir symbol above the word Kvasir in the
 * app's title serif (CMU Serif Bold Extended, public/fonts/cmunbx.ttf), in
 * a light and a dark version. Drawn from src/core/kvasir-mark.ts and
 * rendered with resvg, so no system font is needed.
 *
 *   npx tsx scripts/make-banner.ts
 */
import fs from "node:fs";
import { Resvg } from "@resvg/resvg-js";
import { appIconSvg } from "../src/core/kvasir-mark.ts";

const W = 1876;
const H = 944;
const ICON = 560;
const FONT = "public/fonts/cmunbx.ttf";

function banner(ink: string): string {
	const icon = appIconSvg("flat")
		.replace(/^<svg[^>]*>/, `<svg x="${(W - ICON) / 2}" y="40" width="${ICON}" height="${ICON}" viewBox="0 0 1024 1024">`)
		.trim();
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${icon}<text x="${W / 2}" y="${H - 60}" text-anchor="middle" font-family="CMU Serif" font-weight="bold" font-size="250" fill="${ink}">Kvasir</text></svg>`;
}

for (const [name, ink] of [["light", "#141414"], ["dark", "#f2efe8"]] as const) {
	const png = new Resvg(banner(ink), { font: { fontFiles: [FONT], loadSystemFonts: false }, fitTo: { mode: "width", value: W } }).render().asPng();
	fs.writeFileSync(`docs/assets/kvasir_banner_${name}.png`, png);
	console.log(`docs/assets/kvasir_banner_${name}.png`);
}
