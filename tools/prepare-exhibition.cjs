"use strict";
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),NC=require('../src/color.js');
const root=path.resolve(__dirname,'..');
const read=(name,key)=>{const c={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,'data',name),'utf8'),c);return c.window[key];};
try{
 if(process.argv[2]!=='--reviewed'||!process.argv[3])throw Error('Usage: node tools/prepare-exhibition.cjs --reviewed /path/to/NEW-folder (only after verifying every permission).');
 const dest=path.resolve(process.argv[3]);if(dest===root||dest.startsWith(root+path.sep)||fs.existsSync(dest))throw Error('Use a new folder outside the source repository.');
 const d=NC.validate(read('collection.js','NC_DATA'));if(d.kind!=='released'||!d.samples.length)throw Error('Expected a nonempty released collection.');
 const ids=read('photos.js','NC_PHOTOS'),thumbs=read('receipt-thumbs.js','NC_RECEIPT_THUMBS');if(!Array.isArray(ids)||new Set(ids).size!==ids.length||ids.some(id=>!d.samples.some(s=>s.id===id)))throw Error('Invalid photo manifest.');
 if(!thumbs||typeof thumbs!=='object'||Object.entries(thumbs).some(([id,v])=>!ids.includes(id)||!d.samples.some(s=>s.id===id&&s.designUse)||typeof v!=='string'||!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(v)))throw Error('Stale or unapproved thumbnail manifest; rerun author permissions.');
 for(const id of ids){const p=path.join(root,'assets','specimens',id+'.jpg');if(!fs.lstatSync(p).isFile()||fs.statSync(p).size>10*1024*1024)throw Error('Invalid crop: '+id);const b=fs.readFileSync(p);if(b[0]!==255||b[1]!==216)throw Error('Not JPEG: '+id);}
 fs.mkdirSync(dest,{recursive:true});function copy(rel){const to=path.join(dest,rel);fs.mkdirSync(path.dirname(to),{recursive:true});fs.copyFileSync(path.join(root,rel),to);}
 for(const f of ['index.html','style.css','README.md','DATA-RIGHTS.md','LICENSE','src/color.js','src/app.js','src/atlas-harvest.js','src/studio-design.js','src/studio-export.js','data/collection.js','data/photos.js','data/receipt-thumbs.js','assets/research/chromatic-multiplicity.svg','assets/research/participation-paths.svg','docs/RESEARCH.md','docs/STUDIO.md','docs/DATA.md','docs/VALIDATION.md','docs/RELEASE.md','docs/previews/collection.png','docs/previews/atlas.png','docs/previews/studio.png','docs/previews/about.png'])copy(f);for(const id of ids)copy('assets/specimens/'+id+'.jpg');
 console.log('Prepared reviewed exhibition folder: '+dest+'\nContains public participant-derived data and selected crops. Do NOT commit it to the code repository. No upload performed.');
}catch(e){console.error(e.message);process.exitCode=1;}
