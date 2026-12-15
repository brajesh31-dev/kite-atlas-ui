import { copyFile, readFile, mkdir, rm, writeFile } from 'node:fs/promises';
const dirs=["trip-montage", "packing-mass", "zone-offset", "map-scale", "waypoint-bearing", "seat-tally", "walking-estimate", "daylight-fit", "fare-compare", "note-queue"];
await rm('dist',{recursive:true,force:true});
await mkdir('dist');
for(const file of ['index.html','atlas.css','kite-atlas-ui.js','LICENSE','llm.txt','llms.txt','ACCESSIBILITY.md','README.md','SECURITY.md','CHANGELOG.md','CONTRIBUTING.md','RELEASE.md','NOTICE','QUICKSTART.md','AUTHORS.md','MAINTAINERS.md','CODE_OF_CONDUCT.md','SUPPORT.md','PRIVACY.md','DISCLAIMER.md','COMPATIBILITY.md'])await copyFile(file,'dist/'+file);
await mkdir('dist/docs/visuals',{recursive:true});
for(const file of ['ARCHITECTURE.md','INTERACTION.md','VERIFICATION.md','README.md','INTEGRATION.md','TRIP-MATH.md','PROJECT-CHECKLIST.md','visuals/montage-study.png','visuals/folio-relief.png','visuals/folio-phases.png','visuals/travel-instruments.png'])await copyFile('docs/'+file,'dist/docs/'+file);
await mkdir('dist/examples/travel-card',{recursive:true});
for(const f of ['index.html','field.css','field.js'])await copyFile('examples/travel-card/'+f,'dist/examples/travel-card/'+f);
await writeFile('dist/.nojekyll','');
const sha=process.env.GITHUB_SHA??null;
if(sha!==null && !/^[0-9a-f]{40}$/.test(sha))throw new Error('Invalid GITHUB_SHA');
const {version}=JSON.parse(await readFile('package.json','utf8'));
await writeFile('dist/version.json',JSON.stringify({version,sha})+'\n');
for(const slug of dirs){
  await mkdir('dist/'+slug);
  for(const file of ['index.html','README.md',slug+'.js'])await copyFile(slug+'/'+file,'dist/'+slug+'/'+file);
}
