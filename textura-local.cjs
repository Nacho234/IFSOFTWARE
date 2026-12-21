const fs=require('node:fs');
process.chdir(__dirname);
const webp=fs.readFileSync('assets/flor.webp').toString('base64');
const source="const flor=document.getElementById('mf-reference');\nflor.src=location.protocol==='file:'?'data:image/webp;base64,"+webp+"':flor.dataset.source;";
fs.writeFileSync('textura.js','(()=>{\n'+source+'\n})();\n');