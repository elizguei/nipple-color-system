'use strict';
// Run against the reviewed, already prepared exhibition directory, never against the repository.
const fs=require('node:fs'),path=require('node:path'),NC=require('../src/color.js'),Link=require('../src/exhibition-link.js');
function readAssignment(dir,name,key){const s=fs.readFileSync(path.join(dir,'data',name),'utf8').replace(/^\s*(?:\/\*[\s\S]*?\*\/\s*|\/\/[^\n]*\n\s*)*/,'');const m=s.match(new RegExp('^window\\.'+key+'\\s*=\\s*([\\s\\S]*?)\\s*;?\\s*$'));if(!m)throw Error('Unexpected data format: '+name);return JSON.parse(m[1]);}
function prepare(dir){const root=fs.realpathSync(dir),repo=fs.realpathSync(path.join(__dirname,'..'));if(root===repo||root.startsWith(repo+path.sep)||!fs.existsSync(path.join(root,'index.html'))||fs.existsSync(path.join(root,'.git'))||fs.existsSync(path.join(root,'private-workspace')))throw Error('Use the prepared exhibition folder outside Git.');
 const artwork=Array.from({length:4},(_,i)=>path.join(root,'assets','original-artwork',`original-artwork-0${i+1}.png`));
 const exists=artwork.map(p=>fs.existsSync(p));if(exists.some(Boolean)&&!exists.every(Boolean))throw Error('Incomplete artwork set');
 const raw={schema:1,collection:readAssignment(root,'collection.js','NC_DATA'),photos:readAssignment(root,'photos.js','NC_PHOTOS'),receiptThumbs:readAssignment(root,'receipt-thumbs.js','NC_RECEIPT_THUMBS'),artwork:exists.every(Boolean)};
 const m=Link.validateManifest(raw,NC);for(const id of m.photos){const file=path.join(root,'assets','specimens',id+'.jpg');if(!fs.lstatSync(file).isFile()||!fs.realpathSync(file).startsWith(root+path.sep))throw Error('Missing or unsafe crop: '+id);}
 const headers='/data/exhibition.json\n  Access-Control-Allow-Origin: https://kueiarts.github.io\n  Cache-Control: no-store\n/assets/specimens/*\n  Access-Control-Allow-Origin: https://kueiarts.github.io\n  Cache-Control: no-store\n/assets/original-artwork/*\n  Cache-Control: no-store\n';
 const headerPath=path.join(root,'_headers');if(fs.existsSync(headerPath)&&fs.readFileSync(headerPath,'utf8')!==headers)throw Error('Existing custom _headers; merge manually instead of replacing.');
 const out=JSON.stringify(raw);if(Buffer.byteLength(out)>25*1024*1024)throw Error('Manifest exceeds Pages size limit; partition thumbnails before publication.');
 fs.writeFileSync(path.join(root,'data','exhibition.json'),out+'\n');fs.writeFileSync(headerPath,headers);return {photos:m.photos.length,artwork:raw.artwork};}
module.exports={prepare,readAssignment};
if(require.main===module){try{if(process.argv[2]!=='--reviewed'||!process.argv[3])throw Error('Usage: node tools/connect-exhibition.cjs --reviewed /path/to/prepared-exhibition');const r=prepare(process.argv[3]);console.log('READY: '+r.photos+' reviewed display crops / '+(r.artwork?4:0)+' artwork photographs. Manifest and CORS headers written. No upload performed.');}catch(e){console.error(e.message);process.exitCode=1;}}
