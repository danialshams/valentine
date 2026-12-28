import { mkdir, readFile, writeFile } from "node:fs/promises";

const sourceUrl = new URL("../assets/envelope-source/envelope-photo.b64", import.meta.url);
const outputDirectory = new URL("../public/images/", import.meta.url);
const outputUrl = new URL("../public/images/envelope-photo.webp", import.meta.url);

const encoded = (await readFile(sourceUrl, "utf8")).replace(/\s+/g, "");

if (!encoded || !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) {
  throw new Error("The envelope artwork source is not valid base64.");
}

const image = Buffer.from(encoded, "base64");
const isWebp =
  image.toString("ascii", 0, 4) === "RIFF" &&
  image.toString("ascii", 8, 12) === "WEBP";

if (!isWebp || image.length < 1000) {
  throw new Error("The assembled envelope artwork is not a valid WebP image.");
}

await mkdir(outputDirectory, { recursive: true });
await writeFile(outputUrl, image);

console.log(\`Envelope artwork ready: \${image.length} bytes\`);
