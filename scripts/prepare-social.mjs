import sharp from "sharp";
import { readFile, writeFile } from "node:fs/promises";
import { caseProjects } from "../src/content.mjs";
import {
  monogramSVG,
  wordmarkSVG,
  lockupSVG,
  faviconSVG,
  outlinedText,
  monogram,
} from "../src/brand.mjs";

for (const [name, svg] of Object.entries({
  monogram: monogramSVG(),
  "monogram-reversed": monogramSVG("#ffffff"),
  wordmark: wordmarkSVG(),
  logo: lockupSVG(),
  "logo-reversed": lockupSVG("#ffffff"),
}))
  await writeFile(`assets/brand/${name}.svg`, svg + "\n");
await writeFile("assets/images/favicon.svg", faviconSVG + "\n");
const icons = [];
for (const size of [16, 32, 48]) {
  const png = await sharp(Buffer.from(faviconSVG))
    .resize(size, size)
    .png()
    .toBuffer();
  await writeFile(`assets/brand/favicon-${size}.png`, png);
  icons.push({ size, png });
}
const header = Buffer.alloc(6 + icons.length * 16);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(icons.length, 4);
let offset = header.length;
icons.forEach(({ size, png }, index) => {
  const entry = 6 + index * 16;
  header[entry] = size;
  header[entry + 1] = size;
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(png.length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += png.length;
});
await writeFile(
  "assets/brand/favicon.ico",
  Buffer.concat([header, ...icons.map((x) => x.png)]),
);
await writeFile(
  "assets/brand/apple-touch-icon.png",
  await sharp(Buffer.from(faviconSVG)).resize(180, 180).png().toBuffer(),
);
const socialTitles = {
  home: [
    ["tagline-1", 335],
    ["tagline-2", 322],
  ],
  prooflane: [["prooflane", 450]],
  driftdoctor: [["driftdoctor", 470]],
  stockpulse: [["stockpulse", 470]],
  "sales-forecasting": [
    ["forecast-line-1", 431],
    ["forecast-line-2", 396],
  ],
  "video-game-sales-dashboard": [
    ["games-line-1", 471],
    ["games-line-2", 289],
  ],
};
for (const project of [null, ...caseProjects]) {
  const lines = socialTitles[project?.slug ?? "home"];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#05070d"/>
 <g transform="translate(60 50)">${monogram("#75baff")}</g>
 ${outlinedText(project ? "selected" : "positioning", 150, 65, project ? 324 : 369, "#75baff")}
 ${lines.map(([key, width], i) => outlinedText(key, 60, project ? (lines.length === 2 ? 226 + i * 89 : 258) : 163 + i * 145, width)).join("")}
 <path d="M60 516H1140" stroke="#323d58"/>${outlinedText("domain", 60, 550, 174, "#afbedb")}${project ? outlinedText("wordmark", 986, 545, 154) : ""}</svg>`;
  const art = project && `projects/${project.slug}.svg`;
  const image = project ? await sharp(`assets/images/${art}`)
    .resize(555).png().toBuffer() :
    await sharp({ create: {width:810,height:900,channels:4,background:"#05070d"} })
      .composite([3,2,1,0].map(i=>({input:`assets/images/plane-${i}.webp`,left:0,top:150*i})))
      .png().toBuffer().then(image=>sharp(image).resize(545).png().toBuffer());
  const jpg = await sharp(Buffer.from(svg))
    .composite([
      { input: image, top: project ? 139 : 14, left: project ? 585 : 565 },
    ])
    .jpeg({ quality: 88, mozjpeg: true })
    .toBuffer();
  await writeFile(
    `assets/images/${project ? `og-${project.slug}` : "og-image"}.jpg`,
    jpg,
  );
}
const notices = [
  "AARYA MODY — THIRD-PARTY SOURCES AND NOTICES",
  "Original interactive portfolio, AM geometry and illustrative covers. Wordmark and social-image outlines are derived from bundled fonts.",
  "DM Sans — https://github.com/googlefonts/dm-fonts",
  await readFile("assets/licenses/DM-Sans-OFL.txt", "utf8"),
  "IBM Plex Mono — https://github.com/IBM/plex",
  await readFile("assets/licenses/IBM-Plex-Mono-OFL.txt", "utf8"),
  "Lucide — https://lucide.dev/",
  await readFile("node_modules/lucide/LICENSE", "utf8"),
];
await writeFile(
  "assets/licenses/THIRD-PARTY-NOTICES.txt",
  notices.join("\n\n") + "\n",
);
console.log(
  `Prepared canonical logo exports, favicons, ${caseProjects.length + 1} social images and notices.`,
);
