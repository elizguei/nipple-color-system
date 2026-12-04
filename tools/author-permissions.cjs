'use strict';
// Local curator command. Only existing reviewed public crops are used; no network or upload.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),readline=require('node:readline/promises');
const NC=require('../src/color.js'),root=path.resolve(__dirname,'..'),priv=path.resolve(root,'../private-workspace'),exportsDir=path.join(priv,'exports');
const readJS=(file,key)=>{const ctx={window:{}};vm.runInNewContext(fs.readFileSync(file,'utf8'),ctx);return ctx.window[key]};
const saveJS=(file,key,data)=>fs.writeFileSync(file,`/* Curator-reviewed release settings. */\nwindow.${key}=${JSON.stringify(data,null,2)};\n`);
(async()=>{const rl=readline.createInterface({input:process.stdin,output:process.stdout});try{
 const file=path.join(root,'data','collection.js'),data=NC.validate(readJS(file,'NC_DATA'));
 if(data.kind!=='released'||!data.samples.length)throw Error('Build a real local collection first.');
 if(!fs.existsSync(priv))throw Error('Missing sibling private-workspace. Run from the original kit.');
 const photoIDs=readJS(path.join(root,'data','photos.js'),'NC_PHOTOS')||[],ids=data.samples.map(s=>s.id);
 const thumbFile=path.join(root,'data','receipt-thumbs.js'),old=fs.existsSync(thumbFile)?readJS(thumbFile,'NC_RECEIPT_THUMBS')||{}:{};
 console.log('\nAvailable accessions: '+ids.join(', '));console.log('Current design-use: '+(data.samples.filter(s=>s.designUse).map(s=>s.id).join(', ')||'none'));console.log('Current receipt photo permissions: '+(Object.keys(old).join(', ')||'none'));
 console.log('\nEnter the COMPLETE list of IDs explicitly approved for design reuse, including new pixel samples and variable-resolution extraction. Separate by commas/spaces. NONE removes all permissions. Blank cancels.');
 const parse=(v,allowed)=>{v=v.trim().toUpperCase();if(!v)throw Error('Cancelled; no files changed.');if(v==='NONE')return [];const arr=[...new Set(v.split(/[\s,]+/))];if(arr.some(x=>!allowed.includes(x)))throw Error('Unknown or ineligible accession. No files changed.');return arr};
 const design=parse(await rl.question('Design reuse IDs: '),ids);
 console.log('\nEnter the COMPLETE list of design-approved IDs also explicitly approved for downloadable photo thumbnails. Public exhibition permission alone is not sufficient. NONE = no thumbnails.');
 const thumbs=parse(await rl.question('Receipt photo IDs: '),design.filter(id=>photoIDs.includes(id)));
 console.log('\nDesign reuse: '+(design.join(', ')||'none')+'\nDownloadable thumbnails: '+(thumbs.join(', ')||'none'));
 if((await rl.question('Confirm all listed permissions, including visitor re-extraction, have actually been obtained from the contributors. Public copies may persist. Type YES: ')).trim()!=='YES')throw Error('Cancelled; no files changed.');
 const images={};if(thumbs.length){const sharp=require(path.join(priv,'node_modules','sharp'));for(const id of thumbs){const f=path.join(root,'assets','specimens',id+'.jpg');if(!fs.lstatSync(f).isFile())throw Error('Expected a regular reviewed JPEG: '+id);const buf=await sharp(f,{limitInputPixels:40000000}).resize(160,160,{fit:'inside',withoutEnlargement:true}).jpeg({quality:82}).toBuffer();images[id]='data:image/jpeg;base64,'+buf.toString('base64')}}
 data.samples=data.samples.map(s=>({...s,designUse:design.includes(s.id)}));NC.validate(data);
 fs.mkdirSync(exportsDir,{recursive:true});fs.writeFileSync(path.join(exportsDir,'design-use.json'),JSON.stringify(design,null,2)+'\n',{mode:0o600});saveJS(thumbFile,'NC_RECEIPT_THUMBS',images);saveJS(file,'NC_DATA',data);
 console.log('Updated permissions for '+design.length+' colours and '+thumbs.length+' downloadable thumbnails. Refresh index.html. Nothing uploaded.');
 }catch(e){console.error(e.message);process.exitCode=1}finally{rl.close()}})();
