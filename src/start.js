'use strict';
(async function(){
 const status=document.getElementById('data-status');
 const pages=[...document.querySelectorAll('.page')];
 const nav=[...document.querySelectorAll('[data-page]')];
 const live=NCExhibition.isLive(location);
 function loadApp(){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='src/app.js';s.onload=resolve;s.onerror=()=>reject(Error('Application could not load'));document.body.append(s);});}
 if(!live){await loadApp();return;}
 pages.forEach(p=>p.hidden=true);nav.forEach(b=>b.disabled=true);
 status.textContent='LOADING / REVIEWED PHOTOGRAPHIC ARCHIVE';
 try{
  const res=await fetch(NCExhibition.origin+'/data/exhibition.json',{mode:'cors',credentials:'omit',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(20000)});
  if(!res.ok)throw Error('Archive unavailable: '+res.status);
  const m=NCExhibition.validateManifest(await res.json(),NC);
  window.NC_DATA=m.data;window.NC_PHOTOS=m.photos;window.NC_RECEIPT_THUMBS=m.receiptThumbs;window.NC_ASSET_BASE=NCExhibition.origin+'/';
  const grid=document.getElementById('remote-artwork');if(m.artwork&&grid){grid.hidden=false;document.getElementById("remote-artwork-credit").hidden=false;grid.querySelectorAll('[data-artwork-src]').forEach(img=>img.src=window.NC_ASSET_BASE+img.dataset.artworkSrc);}
  await loadApp();nav.forEach(b=>b.disabled=false);
 }catch(e){console.error('Exhibition connection:',e);pages.forEach(p=>p.hidden=true);status.textContent='PHOTOGRAPHIC ARCHIVE UNAVAILABLE / Please reload to try again. No synthetic records are substituted.';const retry=document.createElement('button');retry.type='button';retry.textContent='Reload';retry.onclick=()=>location.reload();status.append(' ',retry);}
})();
