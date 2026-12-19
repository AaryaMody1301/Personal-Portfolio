import { test } from "node:test";
import assert from "node:assert/strict";
import { canonicalLegacyURL } from "../../src/routes.mjs";
import { legacyDestinations, featured, archive, caseProjects, pagePaths } from "../../src/content.mjs";
test("legacy case routes preserve unrelated parameters and normalize once",()=>{
 for(const project of caseProjects) for(const hash of [project.id,...(project.aliases||[])]){
  const url=canonicalLegacyURL(`https://aaryamody.app/?utm_source=resume&view=world#${hash}`,legacyDestinations);
  assert.equal(url.pathname,`/projects/${project.slug}/`);assert.equal(url.search,"?utm_source=resume");assert.equal(url.hash,"");assert.equal(canonicalLegacyURL(url.href,legacyDestinations).href,url.href);
 }
});
test("archived and malformed fragments cannot lose destinations or throw",()=>{
 for(const project of archive.filter(project=>!project.slug)){const url=canonicalLegacyURL(`https://aaryamody.app/?view=read#${project.id}`,legacyDestinations);assert.equal(url.hash,"#"+project.id);assert.equal(url.pathname,"/");}
 assert.equal(canonicalLegacyURL("https://aaryamody.app/#%E0%A4%A",legacyDestinations).hash,"#%E0%A4%A");
 assert.equal(canonicalLegacyURL("https://aaryamody.app/?view=other#unknown",legacyDestinations).href,"https://aaryamody.app/?view=other#unknown");
 assert.equal(canonicalLegacyURL("https://aaryamody.app/?view=world#island-home",legacyDestinations).hash,"#about");
});
test("homepage selections do not determine which case routes are published",()=>{
 assert.deepEqual(featured.map(project=>project.slug),["prooflane","driftdoctor","stockpulse"]);
 assert.equal(archive.length,12);
 assert.deepEqual(caseProjects.filter(project=>!featured.includes(project)).map(project=>project.slug),["sales-forecasting","video-game-sales-dashboard"]);
 assert.deepEqual(pagePaths,["index.html","projects/prooflane/index.html","projects/driftdoctor/index.html","projects/stockpulse/index.html","projects/sales-forecasting/index.html","projects/video-game-sales-dashboard/index.html"]);
});
