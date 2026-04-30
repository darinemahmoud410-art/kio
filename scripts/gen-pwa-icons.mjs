import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const logoPath = path.join(root, "public", "logo.svg");
const outDir = path.join(root, "public", "icons");

async function makeIcon(size, innerMax) {
    const bg = "#F9F5FF";
    const svg = fs.readFileSync(logoPath);
    const logo = await sharp(svg).resize(innerMax, innerMax, { fit: "inside" }).toBuffer();
    const meta = await sharp(logo).metadata();
    const lw = meta.width ?? innerMax;
    const lh = meta.height ?? innerMax;
    const left = Math.round((size - lw) / 2);
    const top = Math.round((size - lh) / 2);
    await sharp({
        create: { width: size, height: size, channels: 4, background: bg },
    })
        .composite([{ input: logo, left, top }])
        .png()
        .toFile(path.join(outDir, size === 192 ? "icon-192.png" : "icon-512.png"));
}

await fs.promises.mkdir(outDir, { recursive: true });
await makeIcon(192, 134);
await makeIcon(512, 296);
