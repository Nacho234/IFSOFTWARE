// Keep WebP data compressed. Decode only a small window around the playhead.
export function buildFrames(canvas,onDraw,reduced){
  const ctx=canvas.getContext('2d',{alpha:false});
  const parts=new Set(),blobs=[],decoded=new Map(),pending=new Set();
  const size=matchMedia('(pointer: coarse)').matches?7:12;
  let active=false,index=0,displayed=-1,fetching=0,playing=false;
  const failed=new Set();
  const partFor=i=>i===25||i===167||i%8===0?'guia':Math.floor(i/24);

  async function bitmap(blob){
    if(typeof createImageBitmap==='function')return createImageBitmap(blob);
    const image=new Image();
    image.src=URL.createObjectURL(blob);
    try{await image.decode();return image}
    finally{URL.revokeObjectURL(image.src)}
  }

  function decode(){
    if(!active)return;
    const nearby=[];
    for(let d=0;d<=167&&nearby.length<(reduced.matches?1:size);d++){
      const ahead=index+d,behind=index-d;
      if(blobs[ahead])nearby.push(ahead);
      if(!playing&&d&&blobs[behind]&&nearby.length<size)nearby.push(behind);
    }
    let best=displayed;
    for(const [i,image] of decoded){
      if(!nearby.includes(i)){
        image.close?.();
        decoded.delete(i);
      }else if(best<0||Math.abs(i-index)<Math.abs(best-index)){
        best=i;
      }
    }
    // Packs can arrive out of order. Never flash a later pose in place of
    // the disc, or a partially finished can while waiting for the last pose.
    if(best!==displayed&&(best===index||failed.has(partFor(index))||blobs[index]===null)){
      ctx.drawImage(decoded.get(best),0,0);
      displayed=best;
      onDraw(best);
    }
    for(const i of nearby){
      if(pending.size>=3)break;
      if(decoded.has(i)||pending.has(i))continue;
      pending.add(i);
      bitmap(blobs[i]).then(image=>{
        if(active)decoded.set(i,image);
        else image.close?.();
      }).catch(()=>{blobs[i]=null}).finally(()=>{
        pending.delete(i);
        decode();
      });
    }
  }

  async function getPart(id,retry=true){
    parts.add(id);
    fetching++;
    try{
      const response=await fetch('media/disco/'+id+'.bin');
      if(!response.ok)throw Error(response.status);
      const raw=await response.arrayBuffer(),view=new DataView(raw);
      for(let n=0;n<raw.byteLength;){
        const i=view.getUint8(n),len=view.getUint32(n+1,true);
        blobs[i]=new Blob([new Uint8Array(raw,n+5,len)],{type:'image/webp'});
        n+=5+len;
      }
    }catch(e){
      if(retry&&active)getPart(id,false);
      else{
        failed.add(id);
        console.warn('Secuencia de la lata',id,e);
      }
    }finally{
      fetching--;
      decode();
      download();
    }
  }

  function download(){
    if(!active||fetching>=2)return;
    // One sample every eight frames, then the current and adjacent groups.
    const group=Math.floor(index/24);
    const queue=playing?['guia',group,1,2,3,4,5,6]:reduced.matches&&index===167?['guia']:['guia',group,group+1];
    for(const id of queue){
      if(fetching>=2)break;
      if(!parts.has(id)&&(id==='guia'||(id>=1&&id<7)))getPart(id);
    }
  }

  return {
    prefetch(){
      playing=true;
      if(active){download();decode()}
    },
    ready(i){
      return i===displayed||decoded.has(i)||failed.has(partFor(i))||blobs[i]===null;
    },
    seek(i){
      if(i===index&&active)return;
      index=i;
      active=true;
      download();
      decode();
    },
    pause(){
      active=playing=false;
      for(const image of decoded.values())image.close?.();
      decoded.clear();
    }
  };
}
