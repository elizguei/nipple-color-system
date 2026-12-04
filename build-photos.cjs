'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),NC=require('./src/color.js');
try {
 const ctx={window:{}}; vm.runInNewContext(fs.readFileSync(path.join(__dirname,'data','collection.js'),'utf8'),ctx);
 const data=NC.validate(ctx.window.NC_DATA), ids=process.argv.slice(2);
 if(data.kind!=='released')throw Error('Build released colours first.');
 if(new Set(ids).size!==ids.length)throw Error('Duplicate photo accession');
 for(const id of ids){if(!/^NC-[0-9]{4,6}$/.test(id)||!data.samples.some(s=>s.id===id))throw Error('Unknown accession: '+id); const p=path.join(__dirname,'assets','specimens',id+'.jpg');let st=fs.lstatSync(p);if(!st.isFile()||st.size>10*1024*1024)throw Error('Expected regular JPEG under 10 MB: '+id);const b=fs.readFileSync(p);if(b[0]!==255||b[1]!==216||b[2]!==255)throw Error('Invalid JPEG signature: '+id);}
 fs.writeFileSync(path.join(__dirname,'data','photos.js'),'/* Reviewed exhibition crop accessions only. */\nwindow.NC_PHOTOS='+JSON.stringify(ids)+';\n');
 const tf=path.join(__dirname,'data','receipt-thumbs.js');if(fs.existsSync(tf)){const tc={window:{}};vm.runInNewContext(fs.readFileSync(tf,'utf8'),tc);const allowed=data.samples.filter(s=>s.designUse&&ids.includes(s.id)).map(s=>s.id);fs.writeFileSync(tf,'window.NC_RECEIPT_THUMBS='+JSON.stringify(Object.fromEntries(Object.entries(tc.window.NC_RECEIPT_THUMBS||{}).filter(([id])=>allowed.includes(id))))+';\n');}
 for(const name of fs.readdirSync(path.join(__dirname,'assets','specimens')))if(/^NC-\d{4,6}\.jpg$/.test(name)&&!ids.includes(name.slice(0,-4)))fs.rmSync(path.join(__dirname,'assets','specimens',name));
 console.log('Manifest updated for '+ids.length+' explicitly selected crops. No image files staged or uploaded.');
}catch(e){console.error(e.message);process.exit(1)}
