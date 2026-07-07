import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";

const allowedFiles = new Set([
  "banner-main.jpg",
  "banner-side-bottom.jpg",
  "banner-side-top.jpg",
  "bg.jpg",
  "complex-title.png",
  "rail-account.png",
  "rail-bg.png",
  "rail-card.png",
  "rail-icon-1.png",
  "rail-icon-2.png",
  "rail-icon-3.png",
  "rail-icon-4.png",
  "rail-icon-5.png",
  "rail-icon-6.png",
  "rail-newbie.png",
  "rail-rank.png",
  "slide-dot-active.png",
  "slide-dot.png",
  "slide-frame.png",
  "tab-sprite.png",
]);

export async function GET(_: Request, props: { params: Promise<{ file: string }> }) {
  const { file } = await props.params;

  if (!allowedFiles.has(file)) {
    return new Response("Not found", { status: 404 });
  }

  const buffer = await readFile(join(process.cwd(), "src", "assets", "home-news", file));

  return new Response(buffer, {
    headers: {
      "Cache-Control": "public, max-age=0, must-revalidate",
      "Content-Type": getContentType(buffer, file),
    },
  });
}

function getContentType(buffer: Buffer, file: string) {
  if (buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
    return "image/png";
  }

  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return "image/jpeg";
  }

  if (file.endsWith(".png")) {
    return "image/png";
  }

  return "image/jpeg";
}
