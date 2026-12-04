"use strict";
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..');
const fixtureHashes={
  "collection.js": "8ceccbc1ef49fe53313c74810d6c5f96e26b34b1aaef8ddbf4217da9b87767d2",
  "photos.js": "94b33aa73ed1b45771ee7d9a573d1bff948f8cd182a7c3325d4c9e5725fb91fd",
  "receipt-thumbs.js": "fbc9caf7e64b7d2377a79df923adde0fc61bdf6ff130facbd5b3fc0f636bd289"
};
function check(rootDir=root){
 const issues=[];for(const [name,digest] of Object.entries(fixtureHashes)){const file=path.join(rootDir,'data',name);try{if(crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')!==digest)issues.push('Non-fixture data: '+name);}catch(e){issues.push('Missing fixture: '+name);}}
 const allowedAssets=new Set(['assets/specimens/README.md','assets/research/chromatic-multiplicity.svg','assets/research/participation-paths.svg','assets/research/participation-paths-mobile.svg', 'assets/licenses/cc-by-nc-light.svg', 'assets/licenses/cc-by-nc-dark.svg']);
 const licenseHashes={"assets/licenses/cc-by-nc-light.svg":"b4a1e6deb59176f7fc151efc3c755bd36a0c56f6ea6eb1296e6390662297290b","assets/licenses/cc-by-nc-dark.svg":"adff90b35d782ed38b82af4fb994a63b75ca55767c58ff1cbc23964cb6571bda"};
 function walk(dir){for(const ent of fs.readdirSync(dir,{withFileTypes:true})){const full=path.join(dir,ent.name),rel=path.relative(rootDir,full).split(path.sep).join('/');if(['.git','node_modules'].includes(rel))continue;if(ent.isSymbolicLink()){issues.push('Unexpected symlink: '+rel);continue;}if(ent.isDirectory()){if(/(^|\/)(private-workspace|private|photos|exports)(\/|$)/.test(rel))issues.push('Private directory: '+rel);else walk(full);continue;}if(/^assets\//.test(rel)&&!allowedAssets.has(rel))issues.push('Unexpected asset: '+rel);if(/\.(jpg|jpeg|webp|heic|tif|tiff|gif|bmp|pdf|zip|csv)$/i.test(rel))issues.push('Unreviewed file: '+rel);if(/\.png$/i.test(rel)&&!Object.hasOwn(licenseHashes,rel)&&!/^docs\/previews\/(collection|atlas|studio|about)\.png$/.test(rel))issues.push('Unexpected image: '+rel);if(Object.hasOwn(licenseHashes,rel)&&crypto.createHash('sha256').update(fs.readFileSync(full)).digest('hex')!==licenseHashes[rel])issues.push('Changed license asset: '+rel);if(/^data\//.test(rel)&&!Object.hasOwn(fixtureHashes,ent.name))issues.push('Unexpected data file: '+rel);}}
 walk(rootDir);return issues;
}
module.exports={check};if(require.main===module){const issues=check();if(issues.length){console.error('PUBLIC RELEASE CHECK FAILED:\n'+issues.join('\n'));process.exitCode=1;}else console.log('PASS: only the exact synthetic fixtures and expected asset paths. This is not a consent or secret scanner; review every file before publishing.');}
