// node tools/validar.js  -> revisa preguntas, escenas y audios
const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..');const c={window:{},console};vm.createContext(c);
const cargar=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8').replace(/^const (\w+)/gm,'var $1'),c);
['preguntas.js','animaciones.js','extras.js','lib2.js'].forEach(cargar);
for(let i=2;i<=7;i++)cargar(`escenas${i}.js`);
const enRango=(v,i)=>v.split(",").some(r=>{const[a,b]=r.split("-"),lo=+a;return i>=lo&&i<=(r.includes("-")?(b===""?99:+b):lo)});
const VIEJAS=['viento','cielo','luna','mar','nubes','noche','ombligo','suenos'];let err=0;const mal=m=>{console.log("  ✗",m);err++};const ids=new Set();let aud=0;
for(const p of c.PREGUNTAS){
  if(ids.has(p.id))mal(p.id+" repetido");ids.add(p.id);
  if(!/^[a-z0-9]+$/.test(p.id))mal(p.id+" id no ASCII");
  const pasos=[{t:p.pregunta},...p.pasos];
  pasos.forEach((s,i)=>{if(/[¡!]/.test(s.t))mal(`${p.id}-${i} tiene ¡ o !`);if(s.t.length>150)mal(`${p.id}-${i} larga (${s.t.length})`);
    if(!fs.existsSync(path.join(root,'audio',`${p.id}-${i}.mp3`))){aud++;}});
  if(typeof c.ANIMACIONES[p.id]!=="function"){mal(p.id+" sin escena");continue}
  let h;try{h=c.ANIMACIONES[p.id]()}catch(e){mal(p.id+" escena falla: "+e.message);continue}
  if(/<text[^>]*>[A-Za-zÁÉÍÓÚáéíóúñ¿?]{2,}/.test(h.replace(/<text[^>]*>[^<]*[\u{1F000}-\u{1FFFF}☀-➿️][^<]*<\/text>/gu,"")) && !["viento","cielo","luna","mar","nubes","noche","ombligo","suenos"].includes(p.id))mal(p.id+" tiene texto en el dibujo");
  const vs=[...h.matchAll(/data-v="([^"]+)"/g)].map(m=>m[1]);
  if(!VIEJAS.includes(p.id))pasos.forEach((s,i)=>{if(!vs.some(v=>enRango(v,i)))mal(`${p.id} paso ${i} sin dibujo`)});
}
console.log(c.PREGUNTAS.length+" preguntas · "+aud+" audios faltantes · "+err+" errores");
process.exit(err?1:0);
