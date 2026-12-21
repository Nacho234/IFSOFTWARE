const fs=require('node:fs');
process.chdir(__dirname);
const png=fs.readFileSync('assets/flor.png').toString('base64');
const source="const flor=document.getElementById('mf-reference');\nflor.src=location.protocol==='file:'?'data:image/png;base64,"+png+"':flor.dataset.source;";
fs.writeFileSync('textura.js','(()=>{\n'+source+'\n})();\n');