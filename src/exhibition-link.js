'use strict';
// The public repository keeps synthetic fixtures. Only the canonical hosted site loads the reviewed edition.
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.NCExhibition=api;})(typeof window!=='undefined'?window:globalThis,function(){
 const origin='https://nipple-color-system.pages.dev';
 const liveOrigin='https://kueiarts.github.io';
 function isLive(loc){return loc.origin===liveOrigin && /^\/nipple-color-system(?:\/|$)/.test(loc.pathname);}
 function validateManifest(raw,NC){
  if(!raw||raw.schema!==1||typeof raw.artwork!=='boolean'||!Array.isArray(raw.photos)||!raw.receiptThumbs||typeof raw.receiptThumbs!=='object'||Array.isArray(raw.receiptThumbs))throw Error('Invalid exhibition manifest');
  const data=NC.validate(raw.collection);if(data.kind!=='released'||!data.samples.length)throw Error('No released collection is available');
  const ids=new Map(data.samples.map(s=>[s.id,s]));const photos=new Set(raw.photos);
  if(photos.size!==raw.photos.length||raw.photos.some(id=>!ids.has(id)))throw Error('Invalid photo manifest');
  const receiptThumbs=Object.create(null);
  for(const [id,v] of Object.entries(raw.receiptThumbs)){if(!photos.has(id)||!ids.get(id)?.designUse||typeof v!=='string'||!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(v))throw Error('Invalid receipt thumbnail manifest');receiptThumbs[id]=v;}
  return {data,photos:[...photos],receiptThumbs,artwork:raw.artwork};
 }
 return {origin,isLive,validateManifest};
});
