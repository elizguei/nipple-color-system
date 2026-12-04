/* Nipple Color System / design studies. Pure SVG generation, no external I/O. */
(function(root){'use strict';
const NC=typeof module!=='undefined'&&module.exports?require('./color.js'):root.NC;
const W='#FFFFFF', I='#171717', G='#D6D6D6', M='#656565', N='#F5F5F2';
const modes={
 poster:{name:'Poster',index:'01',title:'Colour as hierarchy',question:'How does a colour change its visual role when its area and position change?',roles:['Ground','Primary form','Secondary form']},
 editorial:{name:'Editorial',index:'02',title:'Colour as narrative',question:'Can the same three body-derived colours become a coherent editorial language?',roles:['Spine','Image field','Ring / index']},
 pattern:{name:'Pattern',index:'03',title:'Colour as repetition',question:'How does repeating a finite set of colours create a continuous visual field?',roles:['Module 01','Module 02','Module 03']},
 interface:{name:'Interface',index:'04',title:'Colour as information',question:'What happens when intimate colour becomes the functional language of an interface?',roles:['Outer field','Image field','Form / control']},
 sheet:{name:'Sheet',index:'05',title:'Colour as specification',question:'What information must travel with a colour when it becomes a design material?',roles:['Swatch 01','Swatch 02','Swatch 03']}
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const rect=(x,y,w,h,fill,attrs='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${attrs}/>`;
const line=(x,y,x2,y2,stroke=G)=>`<path d="M${x} ${y}L${x2} ${y2}" fill="none" stroke="${stroke}" stroke-width="1"/>`;
const t=(x,y,s,size=12,fill=I,extra='')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${esc(s)}</text>`;
const mono=(x,y,s,size=11,fill=M,extra='')=>t(x,y,s,size,fill,`font-family="IBM Plex Mono,monospace" ${extra}`);
const safe=bg=>NC.contrast(bg,I)>=NC.contrast(bg,W)?I:W;
const thumb=(src,x,y,size)=>typeof src==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(src)?`<image x="${x}" y="${y}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid slice" href="${src}" xlink:href="${src}"/>`:null;
// Each retained cluster is an independent selectable token. Source IDs remain stable.
function colourLibrary(samples){return samples.filter(s=>s.designUse).flatMap(s=>s.palette.map((p,i)=>({id:s.id+'-P'+String(i+1).padStart(2,'0'),sourceId:s.id,hex:p.hex,weight:p.weight,paletteIndex:i+1,designUse:true})));}
function maskedColours(ss){return ss.map((s,i)=>({id:'COLOUR-'+String(i+1).padStart(2,'0'),hex:s.hex}));}
function roles(mode,ss){return ss.map((s,i)=>modes[mode].roles[i]);}
function metrics(ss){let ds=[];for(let i=0;i<ss.length;i++)for(let j=i+1;j<ss.length;j++)ds.push(NC.delta(NC.lab(ss[i].hex),NC.lab(ss[j].hex)));return {count:ss.length,pairs:ds.length,min:ds.length?Math.min(...ds):null,max:ds.length?Math.max(...ds):null};}
function artwork(mode,ss,opts={}){
 if(!modes[mode]||!ss.length||ss.length>3||ss.some(s=>!NC.validHex(s.hex)))throw Error('Invalid design study');
 const [a,b,c]=[ss[0].hex,ss[1]?.hex||G,ss[2]?.hex||I],m=modes[mode],getThumb=opts.getThumb||(()=>null);let out=rect(0,0,600,800,W)+mono(36,29,'XENOESIS LAB / NIPPLE COLOR SYSTEM',11,I)+mono(564,29,'STUDY '+m.index,11,I,'text-anchor="end"')+line(36,43,564,43)+t(36,86,m.title,36,I,'letter-spacing="-1.5"')+mono(36,109,opts.masked?'COLOUR STUDY / ORIGINS WITHHELD':'CHROMATIC PROVENANCE / '+(opts.synthetic?'SYNTHETIC DEMO':'COLLECTION'),10);
 // Fixed white page and metadata. The colour study is confined to a 528 x 482 stage.
 if(mode==='poster'){
  out+=rect(36,130,528,482,a);const cx=300,cy=342;
  out+=`<circle cx="${cx}" cy="${cy}" r="170" fill="${b}"/><circle cx="${cx}" cy="${cy}" r="96" fill="${c}"/>`;
  out+=line(300,142,300,542,safe(a))+line(100,342,500,342,safe(a));
  out+=rect(51,552,498,44,W)+t(65,580,'Made of us.',24,I,'letter-spacing="-.8"')+mono(535,578,'AREA / FORM / RELATION',10,M,'text-anchor="end"');
 }else if(mode==='editorial'){
  out+=rect(36,130,528,482,N)+rect(36,130,95,482,a)+rect(151,150,393,442,W)+rect(171,170,353,218,b);
  out+=`<circle cx="347.5" cy="279" r="76" fill="none" stroke="${c}" stroke-width="19"/>`;
  out+=mono(171,411,'FIG. 01 / COLOUR FIELD',10)+t(171,458,'Made of us.',47,I,'letter-spacing="-2.5"')+line(171,479,524,479)+t(171,505,'A study in colour and origin.',17,I)+t(171,530,'A body becomes a design language.',15,M)+rect(171,553,76,10,c);
  out+=mono(83,371,'BODILY COLOUR / EDITORIAL',11,safe(a),'text-anchor="middle" transform="rotate(-90 83 371)"');
 }else if(mode==='pattern'){
  const cs=ss.map(s=>s.hex);out+=rect(36,130,528,482,N);
  // Two triangular halves per module; equal modules, deterministic cyclic colour assignments.
  const x0=76,y0=150,step=56;
  for(let r=0;r<8;r++)for(let j=0;j<8;j++){let x=x0+j*step,y=y0+r*step,k=(r+j)%cs.length,k2=(r+j+1)%cs.length;out+=rect(x,y,step,step,cs[k]);out+=`<path d="M${x} ${y} L${x+step} ${y} L${(r+j)%2===0?x+step:x} ${y+step} Z" fill="${cs[k2]}"/>`;}
  out+=rect(x0,y0,448,448,'none','stroke="#171717" stroke-width=".5"');
 }else if(mode==='interface'){
  out+=rect(36,130,528,482,a)+rect(86,164,428,414,W,'stroke="#D6D6D6"');
  out+=mono(108,190,'NIPPLE COLOR / INDEX',11,I)+line(108,204,492,204)+rect(108,222,384,164,b);
  out+=`<circle cx="300" cy="304" r="52" fill="${c}"/>`;
  out+=t(108,427,'Made of us.',38,I,'letter-spacing="-1.5"')+t(108,453,'A colour library generated from bodies.',15,M)+rect(108,474,172,38,c)+t(194,498,'Explore collection',13,safe(c),'text-anchor="middle"')+line(108,535,492,535)+mono(108,554,'COLOUR / SOURCE / ACCESSION',10);
 }else{
  out+=rect(36,130,528,482,N)+mono(56,155,'COLOUR SPECIFICATION / sRGB',11,I);
  ss.forEach((s,i)=>{const y=177+i*135,l=NC.lab(s.hex);out+=rect(56,y,166,109,s.hex)+t(244,y+32,s.id,29,I,'letter-spacing="-1"')+mono(244,y+56,s.hex,14,I)+mono(244,y+80,`L* ${l[0].toFixed(2)}  a* ${l[1].toFixed(2)}  b* ${l[2].toFixed(2)}`,11)+line(56,y+119,544,y+119);});
 }
 out+=line(36,632,564,632)+mono(36,650,(opts.masked?'SELECTED COLOURS / SOURCES WITHHELD':'SOURCE REGISTER / SELECTED COLOURS')+' / '+String(ss.length).padStart(2,'0'),10,I);
 const cell=528/ss.length;ss.forEach((s,i)=>{const x=36+i*cell,im=opts.includePhotos?thumb(getThumb(s),x,665,48):null;out+=rect(x,665,48,48,s.hex);if(im)out+=im;out+=rect(x+52,665,Math.max(0,cell-60),12,s.hex)+mono(x+52,691,s.id,11,I)+mono(x+52,707,s.hex,10)+mono(x+52,720,opts.masked?'AWAITING CHECKOUT':im?'SOURCE CROP':'COLOUR ONLY',8);});
 out+=line(36,728,564,728)+mono(36,748,opts.synthetic?'SYNTHETIC COLOURS / NOT PARTICIPANT DATA':'IMAGE-DERIVED sRGB / NOT A PRINT RECIPE',10)+mono(36,766,'KUEIARTS / XENOESIS LAB / V1.0.0',10,I)+mono(564,766,'NCS / '+m.index,10,I,'text-anchor="end"');
 return `<g font-family="Helvetica,Arial,sans-serif">${out}</g>`;
}
function receipt(mode,ss,opts={}){const m=modes[mode],height=245+ss.length*120;let b=rect(0,0,440,height,W)+mono(24,28,'NIPPLE COLOR SYSTEM / XENOESIS LAB',11,I)+t(24,62,'Colour source receipt.',29,I,'letter-spacing="-1"')+mono(24,85,'STUDY '+m.index+' / '+m.name.toUpperCase(),11,I)+mono(24,103,(opts.synthetic?'SYNTHETIC DEMONSTRATION':'AUTHORISED COLLECTION')+' / V1.0.0',10)+mono(24,120,opts.date||'',10);
 ss.forEach((s,i)=>{const y=139+i*120,l=NC.lab(s.hex),src=opts.includePhotos?thumb((opts.getThumb||(()=>null))(s),24,y+12,76):null;b+=line(24,y,416,y)+rect(24,y+12,76,76,N)+(src||mono(62,y+52,opts.synthetic?'DEMO':'NO PHOTO',9,M,'text-anchor="middle"'))+rect(108,y+12,42,76,s.hex)+t(166,y+31,s.id,19)+mono(166,y+49,s.hex,12,I)+mono(166,y+67,m.roles[i],11)+mono(166,y+85,`L* ${l[0].toFixed(2)} / C* ${NC.chroma(s.hex).toFixed(2)}`,10);});
 const y=139+ss.length*120;b+=line(24,y,416,y)+mono(24,y+19,'Each colour retains its specimen and cluster ID.',10)+mono(24,y+36,'Image-derived sRGB; not calibrated material colour.',10)+mono(24,y+53,'Photo crops require separate redistribution permission.',10)+mono(24,y+70,'KUEIARTS / XENOESIS LAB',11,I);
 return {body:`<g font-family="Helvetica,Arial,sans-serif">${b}</g>`,height};}
const api={modes,roles,metrics,artwork,receipt,colourLibrary,maskedColours};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.NCStudio=api;
})(typeof globalThis!=='undefined'?globalThis:this);
