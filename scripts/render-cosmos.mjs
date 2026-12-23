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
  for(const light of [false,true]){
    const url=await page.evaluate(light=>{
      const canvas=document.createElement("canvas");
      canvas.width=1430;
      canvas.height=1040;
      return window.cosmos.poster(canvas,light);
    },light);
    const stem="assets/images/cosmos"+(light?"-light":"");
    await writeFile(stem+".webp",Buffer.from(url.split(",")[1],"base64"));
    await sharp(stem+".webp").resize(660).webp({quality:74,effort:6}).toFile(stem+"-small.webp");
  }
}finally{await browser.close()}
