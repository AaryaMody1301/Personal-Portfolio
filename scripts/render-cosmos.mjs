import sharp from "sharp";
// Regenerate only when changing the WebGL geometry, not on each static build.
import { chromium } from "playwright";
import { build } from "esbuild";
import { writeFile } from "node:fs/promises";
const browser=await chromium.launch({channel:process.env.PLAYWRIGHT_CHROMIUM_CHANNEL||"chromium",args:["--enable-unsafe-swiftshader"]});
try {
  const page=await browser.newPage();
  const {outputFiles}=await build({entryPoints:["src/cosmos.mjs"],bundle:true,write:false,globalName:"cosmos"});
  await page.addScriptTag({content:outputFiles[0].text});
  const url=await page.evaluate(()=>{
    const canvas=document.createElement("canvas");
    canvas.width=1430;
    canvas.height=1040;
    return window.cosmos.poster(canvas);
  });
  await writeFile("assets/images/cosmos.webp",Buffer.from(url.split(",")[1],"base64"));
  await sharp("assets/images/cosmos.webp").resize(715).webp({quality:85}).toFile("assets/images/cosmos-small.webp");
}finally{await browser.close()}
