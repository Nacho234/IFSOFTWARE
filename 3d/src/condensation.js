// Beads on frame 167. Each line connects two existing drops on the label.
// x, y, horizontal drift, fall, radius, delay, duration, repeat (seconds).
const paths=[
  [833,519,5,71,8,.0,3.4,9.8],
  [1151,281,-1,79,6,.8,3.9,8.6],
  [779,292,-1,77,6,2.6,2.9,11.1],
  [863,613,-2,69,7,4.2,3.8,10.2],
  [1140,430,2,83,6,5.6,3.6,9.4],
  [840,371,8,85,7,7.1,4.1,10.8]
];
const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t);

export function condensation(shot){
  // Only repaint the area of the label, never the full HD frame or the table.
  const canvas=document.createElement('canvas');
  canvas.className='condensation';
  canvas.width=440;
  canvas.height=500;
  canvas.setAttribute('aria-hidden','true');
  const ctx=canvas.getContext('2d');
  const label=document.createElement('canvas');
  label.width=canvas.width;
  label.height=canvas.height;
  label.getContext('2d').drawImage(shot.firstElementChild,740,240,440,500,0,0,440,500);
  shot.append(canvas);
  const shade=ctx.createLinearGradient(0,-1,0,1);
  shade.addColorStop(0,'#1400004d');
  shade.addColorStop(.45,'#2300009c');
  shade.addColorStop(.81,'#ffb19838');
  shade.addColorStop(1,'#ffefdcdb');
  function bead([sx,sy,dx,dy,r,delay,span,repeat],clock){
    if(clock<delay)return;
    const t=(clock-delay)%repeat/span;
    if(t>=1)return;
    // Accumulate, slip, briefly catch on the next bead, then merge below.
    const p=.38*ease((t-.1)/.35)+.62*ease((t-.43)/.38);
    const bend=v=>dx*v+Math.sin(v*Math.PI*2)*1.4;
    const x=sx-740+bend(p),y=sy-240+dy*p;
    const rx=r*(.69+.36*ease(t/.4)),ry=rx*(1.04+.52*Math.sin(Math.PI*p)**2);
    ctx.save();
    ctx.globalAlpha=ease(t/.14)*ease((1-t)/.21);
    const tail=Math.max(0,p-.42);
    const streak=ctx.createLinearGradient(0,y-36,0,y);
    streak.addColorStop(0,'#fff0');
    streak.addColorStop(1,'#ffc5ac73');
    ctx.strokeStyle=streak;
    ctx.lineWidth=rx*.39;
    ctx.beginPath();
    for(let i=0;i<=7;i++){
      const v=tail+(p-tail)*i/7;
      ctx.lineTo(sx-740+bend(v),sy-240+dy*v);
    }
    ctx.stroke();
    ctx.translate(x,y);
    ctx.scale(rx,ry);
    ctx.beginPath();
    ctx.moveTo(0,-1.21);
    ctx.bezierCurveTo(.59,-1.1,1,-.46,1,.11);
    ctx.bezierCurveTo(1,1.32,-1,1.32,-1,.11);
    ctx.bezierCurveTo(-1,-.43,-.48,-1.04,0,-1.21);
    ctx.strokeStyle='#2b070a94';
    ctx.lineWidth=.23;
    ctx.stroke();
    ctx.clip();
    ctx.drawImage(label,x-rx*1.6,y-ry*1.75,rx*2.7,ry*3.4,-1,-1.25,2,2.3);
    ctx.fillStyle=shade;
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(sx>960?.43:-.43,-.59+p*.16,.28,.13,sx>960?.7:-.7,0,2*Math.PI);
    ctx.fillStyle='#fff6eacc';
    ctx.fill();
    ctx.restore();
  }
  let frame=0,time=0,previous=0;
  function draw(now){
    frame=requestAnimationFrame(draw);
    if(now-previous<1000/40)return;
    if(previous)time+=Math.min(now-previous,80)/1000;
    previous=now;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for(const path of paths)bead(path,time);
  }
  return active=>{
    if(active&&!frame)frame=requestAnimationFrame(draw);
    else if(!active&&frame){
      cancelAnimationFrame(frame);
      frame=previous=0;
      ctx.clearRect(0,0,canvas.width,canvas.height);
    }
  };
}
