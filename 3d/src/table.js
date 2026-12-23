// Local coordinates follow the 1920 × 1080 shot. Only the lower strip is
// needed. Draw it once, then let the camera move the entire shot together.
export function createTable(){
  const canvas=document.createElement('canvas');
  canvas.className='buildTable';
  canvas.setAttribute('aria-hidden','true');
  // Extend past the sides of the film on wide screens.
  canvas.width=3840;
  canvas.height=234;
  const ctx=canvas.getContext('2d');
  // The contact is now at three quarters of the ledge, under the can.
  const foot=canvas.width*.75;
  ctx.translate(foot,-900);
  function ramp(x1,y1,x2,y2,stops){
    const grad=ctx.createLinearGradient(x1,y1,x2,y2);
    for(const [at,color] of stops)grad.addColorStop(at,color);
    return grad;
  }
  function light(x,y,w,h,color){
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(w,h);
    const grad=ctx.createRadialGradient(0,0,0,0,0,1);
    grad.addColorStop(0,color);
    grad.addColorStop(1,'transparent');
    ctx.fillStyle=grad;
    ctx.fillRect(-1,-1,2,2);
    ctx.restore();
  }

  // A continuous black ledge with a thin grey highlight on the straight edge.
  const rear=946,edge=1004;
  ctx.fillStyle=ramp(0,edge,0,1116,[
    [0,'#171719'],[.035,'#09090a'],[.47,'#040405'],[.52,'#0e0e10'],
    [.53,'#000'],[.56,'#101012'],[1,'#000']
  ]);
  ctx.fillRect(-foot,edge,canvas.width,112);
  ctx.fillStyle=ramp(-1120,0,1120,0,[
    [0,'#242425'],[.28,'#656567'],[.49,'#333335'],[.78,'#474749'],[1,'#1e1e20']
  ]);
  ctx.fillRect(-foot,edge,canvas.width,2);
  ctx.save();
  ctx.beginPath();
  ctx.rect(-foot,rear,canvas.width,edge-rear);
  ctx.clip();
  ctx.fillStyle=ramp(0,rear,0,edge,[[0,'#111112'],[.15,'#171719'],[1,'#0a0a0b']]);
  ctx.fillRect(-foot,rear,canvas.width,edge-rear);
  light(-390,960,690,76,'#69696c61');
  light(410,955,600,77,'#5555574d');
  light(20,965,410,85,'#000d');
  // Fine matte texture, fixed to the surface and softened by perspective.
  const grain=document.createElement('canvas');
  grain.width=384;grain.height=128;
  const g=grain.getContext('2d'),pixels=g.createImageData(grain.width,grain.height);
  let seed=271;
  for(let i=0;i<pixels.data.length;i+=4){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=seed>>>24;
    pixels.data[i+3]=24;
  }
  g.putImageData(pixels,0,0);
  ctx.globalCompositeOperation='overlay';
  ctx.fillStyle=ctx.createPattern(grain,'repeat');
  ctx.fillRect(-foot,rear,canvas.width,edge-rear);
  ctx.globalCompositeOperation='source-over';
  // A diffused red bounce falls off into the contact shadow.
  light(-108,985,146,39,'#ad251a3d');
  light(142,978,140,47,'#9e211b30');
  light(0,958,314,52,'#000');
  ctx.save();
  ctx.translate(0,948);
  ctx.scale(222,46);
  const shadow=ctx.createRadialGradient(0,0,0,0,0,1);
  shadow.addColorStop(0,'#000');
  shadow.addColorStop(.79,'#000');
  shadow.addColorStop(1,'#0000');
  ctx.fillStyle=shadow;
  ctx.fillRect(-1,-1,2,2);
  ctx.restore();
  ctx.restore();

  // Leave the original rim and the printed aluminum completely unobstructed.
  ctx.globalCompositeOperation='destination-out';
  ctx.beginPath();
  ctx.moveTo(-234,810);
  ctx.lineTo(-230,878);
  ctx.bezierCurveTo(-229,922,-195,958,-131,972);
  ctx.bezierCurveTo(-70,988,70,988,131,972);
  ctx.bezierCurveTo(195,958,229,922,230,878);
  ctx.lineTo(234,810);
  ctx.fillStyle='#000';
  ctx.fill();
  return canvas;
}
