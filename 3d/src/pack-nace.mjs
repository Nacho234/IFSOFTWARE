// node src/pack-nace.mjs "…/para la web/cuadros"
// Keep the original WebP bytes. A sparse pass lets a fast scroll seek
// anywhere while the remaining frames download in groups of 24.
import {readFile, mkdir, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
const folder=process.argv[2];
if(!folder)throw Error('Falta la carpeta de cuadros');
const dest=fileURLToPath(new URL('../media/disco/',import.meta.url));
const parts=new Map();
for(let i=25;i<168;i++){
  const frame=await readFile(join(folder,String(i).padStart(3,'0')+'.webp'));
  if(frame.toString('ascii',8,12)!=='WEBP')throw Error('Cuadro inválido '+i);
  const group=i===25||i%8===0||i===167?'guia':Math.floor(i/24);
  const header=Buffer.alloc(5);
  header.writeUInt8(i);
  header.writeUInt32LE(frame.length,1);
  if(!parts.has(group))parts.set(group,[]);
  parts.get(group).push(header,frame);
}
await mkdir(dest,{recursive:true});
for(const [id,frames] of parts)await writeFile(join(dest,id+'.bin'),Buffer.concat(frames));
