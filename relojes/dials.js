// Watch faces in a 1,000-unit design space. The case, bezel and central
// hand stack are separate meshes. The printed dial is viewed from +Z.
export function drawDial(ctx, model, size) {
  const steps = paintDial(ctx, model, size);
  while (!steps.next().done) { /* synchronous preview */ }
}

export function* paintDial(ctx, model, size) {
  const c=ctx, {PI,sin,cos}=Math, turn=2*PI, scale=size/1000;
  const diver=model===0, panda=model===1, blue=model===2;
  const ink=panda?'#15161a':'#f4f5f1';
  c.save();
  c.setTransform(1,0,0,1,0,0);
  c.clearRect(0,0,size,size);
  c.translate(size/2,size/2);
  c.scale(scale,scale);
  c.globalAlpha=1;
  c.lineJoin='round';c.lineCap='butt';
  c.textBaseline='alphabetic';c.textAlign='center';

  const brush=(gradient,stops)=>{
    for(let i=0;i<stops.length;i+=2)gradient.addColorStop(stops[i],stops[i+1]);
    return gradient;
  };
  const linear=(x,y,X,Y,...s)=>brush(c.createLinearGradient(x,y,X,Y),s);
  const radial=(x,y,r,...s)=>brush(c.createRadialGradient(x,y,0,x,y,r),s);
  function at(x,y,a,fn){
    c.save();c.translate(x,y);if(a)c.rotate(a);fn();c.restore();
  }
  function fill(style){c.fillStyle=style;c.fill()}
  function stroke(style,w){c.strokeStyle=style;c.lineWidth=w;c.stroke()}
  function disk(x,y,r,col){
    c.beginPath();c.arc(x,y,r,0,turn);
    if(col)fill(col);
  }
  function ring(r,col,w=1,start=0,end=turn){
    c.beginPath();c.arc(0,0,r,start,end);stroke(col,w);
  }
  function box(x,y,w,h,col){
    c.fillStyle=col;c.fillRect(x,y,w,h);
  }
  function rounded(w,h,r,col){
    const x=w/2,y=h/2;
    c.beginPath();c.moveTo(r-x,-y);c.lineTo(x-r,-y);
    c.arcTo(x,-y,x,y,r);c.arcTo(x,y,-x,y,r);
    c.arcTo(-x,y,-x,-y,r);c.arcTo(-x,-y,x,-y,r);c.closePath();
    if(col)fill(col);
  }
  function polygon(points,col){
    c.beginPath();c.moveTo(points[0],points[1]);
    for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
    c.closePath();fill(col);
  }
  function shade(blur=6,dy=4,weight=.75){
    c.shadowBlur=blur*scale;c.shadowOffsetX=1.6*scale;c.shadowOffsetY=dy*scale;
    c.shadowColor='rgba(0,0,0,'+weight+')';
  }
  function text(str,y,font,width,color=ink,tracking=0,x=0){
    c.save();c.translate(x,y);c.font=font;c.fillStyle=color;
    // Position the type explicitly so kerning is independent of browser support
    // for CSS letter-spacing on the canvas.
    const advances=Array.from(str,ch=>c.measureText(ch).width);
    const total=advances.reduce((n,w)=>n+w,0)+tracking*(str.length-1);
    c.scale(width/total,1);
    let start=-total/2;
    for(let i=0;i<str.length;i++){
      const anchor=start+advances[i]/2;
      // A fraction of a dial unit is enough to catch a raking reflection
      // along the lower lip of a raised deposit of pad-printing ink.
      if(width>80){
        c.fillStyle=panda?'rgba(255,255,252,.68)':'rgba(0,0,0,.59)';
        c.fillText(str[i],anchor+.34,.85);c.fillStyle=color;
      }
      c.fillText(str[i],anchor,0);
      start+=advances[i]+tracking;
    }
    c.restore();
  }
  const sans=(pt,weight=600)=>weight+' '+pt+'px Arial, sans-serif';
  const polished=(r)=>linear(-r,-r*.42,r,r*.42,
    0,'#20252a',.09,'#c5cacc',.19,'#fff',.31,'#868b90',.42,'#343538',
    .48,'#090d11',.5,'#a6afb5',.575,'#fff',.76,'#bfc4c5',.89,'#43484c',1,'#eff3f2');
  // Contact shadows are baked into the print. The furniture and Cyclops
  // receive their own reflection passes from the 3D studio.
  let seed=1576231;
  const noise=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  // Hold the irregularity in dial space so tiny ridges never flicker from
  // frame to frame. Only the broad metal sheen moves with the studio.
  function* texture(){
    const img=c.getImageData(0,0,size,size),p=img.data;
    const ray=new Float32Array(8192),semi=size/2;
    if(blue)for(let i=0;i<ray.length;i++){
      ray[i]=(noise()+noise()+noise()-1.5)*18;
    }
    // Row-major order keeps the random stream identical across chunks.
    // The sunburst uses atan2 for each pixel, so it gets smaller slices.
    const rows=blue?96:160;
    for(let y=0;y<size;y++){
      if(y%rows===0)yield;
      const dy=y-semi+.5,span=Math.sqrt(semi*semi-dy*dy);
      const first=Math.ceil(semi-span),end=Math.floor(semi+span);
      for(let x=first,i=(y*size+first)*4;x<end;x++,i+=4){
        let delta=(noise()+noise()-1)*(panda?4:blue?4.4:2.75);
        if(blue){
          const dx=x-semi+.5,index=(Math.atan2(dy,dx)+PI)*8192/turn;
          const k=index|0,weight=index-k;
          const line=(1-weight)*ray[k&8191]+weight*ray[(k+1)&8191];
          const reach=Math.min(1,(dx*dx+dy*dy)/(semi*semi)*3.9);
          delta+=reach*(.69*line+.27*ray[k>>2]+.18*ray[k>>5]);
        }
        p[i]+=delta*(blue?.69:1);p[i+1]+=delta;p[i+2]+=delta*(blue?1.15:1);
      }
    }
    c.putImageData(img,0,0);
  }

  // Lacquer, satin and ray brushing.
  disk(0,0,500);c.clip();
  if(blue){
    disk(0,0,501,radial(65,-49,558,0,'#2866a4',.66,'#12467e',1,'#061f44'));
    const stops=[0,'#103264',.062,'#245e99',.127,'#669ac9',.176,'#2c70ad',
      .24,'#11447f',.309,'#061f47',.366,'#0c3268',.435,'#1a467c',.5,'#103264',
      .562,'#215b96',.627,'#5b90bf',.676,'#2c70ad',.74,'#11447f',.809,'#061f47',
      .866,'#0c3268',.935,'#1a467c',1,'#103264'];
    if(c.createConicGradient){
      disk(0,0,502,brush(c.createConicGradient(-1.23,0,0),stops));
    }else{
      for(let j=0;j<720;j++){
        const a=turn*j/720,l=cos(a+.43)**4;
        polygon([0,0,502*cos(a),502*sin(a),502*cos(a+.011),502*sin(a+.011)],
          'hsl(211,62%,'+(17+35*l)+'%)');
      }
    }
    disk(0,0,500,radial(0,0,500,0,'rgba(4,24,57,.58)',.38,'rgba(10,37,70,.12)',
      .75,'rgba(5,14,29,0)',1,'rgba(0,10,29,.37)'));
  }else if(panda){
    disk(0,0,501,linear(-360,-414,295,470,0,'#d8d9d6',.26,'#fdfdf9',.54,'#edecea',.79,'#f9f9f6',1,'#cbcfce'));
    disk(0,0,501,radial(-103,-205,707,0,'rgba(255,255,255,.45)',.63,'rgba(241,246,253,.025)',1,'rgba(80,88,103,.21)'));
  }else{
    disk(0,0,502,linear(-281,-438,363,421,0,'#0b0f13',.22,'#171b1e',.54,'#040507',.84,'#070a0c',1,'#171a1d'));
    disk(0,0,501,radial(-183,-248,452,0,'rgba(91,104,109,.115)',.72,'rgba(42,58,61,0)',1,'rgba(3,6,8,.13)'));
  }
  yield* texture();
  yield;
  // Gentle chapter-ring occlusion with a thin silver inner reflection.
  disk(0,0,502,radial(0,0,500,0,'transparent',.875,'transparent',.936,'rgba(5,10,14,.055)',
    .975,'rgba(0,0,0,.21)',1,'rgba(0,0,0,.62)'));
  ring(491.7,'rgba(255,255,255,.47)',.86,-2.82,-.69);
  ring(490,'rgba(255,255,255,.32)',.84,.19,1.09);
  ring(498,polished(485),3);
  ring(494,'rgba(5,10,12,.58)',1.5);

  function coronet(x,y,width,mini=false){
    at(x,y,0,()=>{
      c.scale(width/100,width/100);
      // The large coronet itself is solid metal in indices.js. Only the
      // shadow and the tiny printed mark between SWISS and MADE belong here.
      const face=mini?ink:'rgba(5,8,10,.65)';
      c.save();if(!mini)shade(5.6,4.1,.72);
      c.beginPath();
      c.moveTo(-28,30);c.lineTo(-45,-24);c.lineTo(-23,9);c.lineTo(-24,-38);
      c.lineTo(-10,6);c.lineTo(0,-44);c.lineTo(9,6);c.lineTo(24,-38);
      c.lineTo(23,9);c.lineTo(45,-24);c.lineTo(28,30);
      c.bezierCurveTo(24,43,-24,43,-28,30);
      c.closePath();
      c.moveTo(22,29);
      c.ellipse(0,29,22,6.3,0,0,turn,true);c.closePath();
      c.fillStyle=face;c.fill('evenodd');
      c.restore();
      for(const [px,py] of [[-45,-24],[-24,-38],[0,-44],[24,-38],[45,-24]]){
        disk(px,py,5.6,face);
      }
    });
  }
  function contact(i){
    if((diver||blue)&&i===3)return;
    if(!diver&&i===0)return;
    at(0,0,i*turn/12,()=>{
      const color=panda?'#3c3f44':'#080a0d';
      shade(panda?7.1:9.3,panda?4:5,panda?.48:.86);
      if(diver&&i===0){
        polygon([-66,-437,66,-437,0,-315],color);
      }else if(diver&&i%3!==0){
        disk(0,-397,42.5,color);
      }else{
        const h=diver?113:blue?122:i%3===0?45:88;
        c.translate(0,diver?-383:-439+h/2);
        rounded(diver?58:blue?39:36,h,panda?3:1.5,color);
      }
      c.shadowBlur=2.5*scale;c.shadowOffsetX=.7*scale;c.shadowOffsetY=1.35*scale;
      c.shadowColor='rgba(0,0,0,.61)';stroke('rgba(10,12,17,.63)',1.4);
    });
  }
  // Calibrated peripheral scales.
  const steps=panda?300:60;
  for(let i=0;i<steps;i++){
    const major=i%(steps/12)===0, minute=i%(steps/60)===0;
    if(!panda&&(i===29||i===30||i===31))continue;
    if(panda&&i>=141&&i<=159)continue;
    if(blue&&major)continue;
    const h=panda?(major?36:minute?28:12):blue?23:major?34:31;
    const w=panda?(major?6.6:minute?3.7:1.45):blue?3.8:major?7.9:4.1;
    at(0,0,turn*i/steps,()=>box(-w/2,-483,w,h,ink));
  }
  if(blue){
    for(let i=0;i<12;i++)if(i!==6){
      at(0,0,i*turn/12,()=>{
        const reverse=i>=4&&i<=8;
        at(0,-467,reverse?PI:0,()=>text(String(i?i*5:60).padStart(2,'0'),8,sans(23),31));
      });
    }
  }

  function register(x,y,unit,angle){
    at(x,y,0,()=>{
      const r=132;
      c.save();shade(6.2,3.1,.56);disk(0,0,r+2.8,polished(r));c.restore();
      disk(0,0,r,linear(-65,-113,64,110,0,'#08080a',.21,'#242427',.48,'#08090b',.74,'#18191b',1,'#060609'));
      for(let k=0;k<19;k++)ring(92+2*k,'rgba(220,220,222,.15)',.59);
      ring(130.4,'#050508',1.9);ring(128.7,'rgba(243,245,247,.52)',.83);
      ring(127.4,'rgba(255,255,255,.36)',1.21,1.18,2.59);
      ring(126.3,'rgba(255,255,255,.28)',.82,-1.87,-.92);
      ring(94.3,'rgba(0,0,0,.82)',3.4);
      ring(93.2,'rgba(249,248,250,.62)',.85);
      disk(0,0,92,polished(87));
      disk(0,0,89,linear(-52,-88,40,80,0,'#575a5b',.071,'#c6c7c4',.34,'#fafaf6',.73,'#dadbd9',1,'#f5f5ef'));
      // Each recessed register has a bright pair of fan-shaped reflections
      // on the spun silver, overlaid with fine concentric tool marks.
      if(c.createConicGradient){
        const fan=c.createConicGradient(-.56+x*.0007,0,0);
        for(let j=0;j<2;j++){
          fan.addColorStop(.5*j,'rgba(41,47,52,.23)');
          fan.addColorStop(.5*j+.12,'rgba(170,180,184,.08)');
          fan.addColorStop(.5*j+.204,'rgba(255,255,252,.73)');
          fan.addColorStop(.5*j+.29,'rgba(255,255,252,.19)');
          fan.addColorStop(.5*j+.374,'rgba(58,62,66,.16)');
        }
        fan.addColorStop(1,'rgba(41,47,52,.23)');
        disk(0,0,89,fan);
      }
      disk(0,0,89,radial(0,0,89,0,'rgba(22,24,29,.42)',.19,'rgba(45,44,48,.02)',
        .77,'transparent',.925,'rgba(37,41,44,.13)',1,'rgba(13,17,22,.52)'));
      for(let k=0;k<32;k++){
        const cut=3+2.65*k;
        ring(cut,'rgba(45,47,50,.25)',.67);
        ring(cut+.86,'rgba(250,250,250,.35)',.63);
      }
      ring(86.4,'rgba(255,255,255,.76)',1.23,.3,1.8);
      ring(89,'#56585a',1.7);
      const divisions=unit===12?36:unit;
      for(let k=0;k<divisions;k++){
        const major=k%(unit===12?3:5)===0;
        const numeral=k%(unit===12?9:unit/3)===0;
        at(0,0,turn*k/divisions,()=>{
          const h=numeral?3.2:major?18.3:9.6;
          box(major?-1.56:-.82,-126,major?3.12:1.64,h,'#f4f5f3');
        });
      }
      const divisionsWithNumber=unit===12?4:3;
      for(let n=0;n<divisionsWithNumber;n++){
        const a=n*turn/divisionsWithNumber;
        const value=String(n===0?unit:n*unit/divisionsWithNumber);
        text(value,-cos(a)*108+8.1,sans(23.5,600),value.length===1?13.4:25.1,'#fafbf8',.26,sin(a)*108);
      }
      at(0,0,angle,()=>{
        // The needle, collet and pin are machined in indices.js. Keep a
        // soft contact footprint rather than a second flat copy of them.
        c.save();shade(4.4,3.1,.53);
        polygon([-1,-119,1,-119,3.6,-11,3,40,-3,40,-3.6,-11],'rgba(6,9,11,.76)');
        disk(0,0,10.6,'#222629');c.restore();
      });
    });
  }
  if(panda){
    register(-235,-35,12,-.46);
    register(235,-35,30,.48);
    register(0,235,60,2.29);
    const name='DAYTONA';
    for(let i=0;i<name.length;i++){
      at(0,235,(i-3)*.135,()=>text(name[i],-148,sans(23.8,700),17,'#b8121b'));
    }
  }
  for(let i=0;i<12;i++)contact(i);
  if(diver){
    coronet(0,-256,72);
    text('ROLEX',-171,'bold 52px "Times New Roman", serif',203,ink,1.7);
    text('OYSTER PERPETUAL DATE',-137,sans(23.3),315,ink,.77);
    text('SUBMARINER',163,sans(26),204,ink,1.2);
    text('1000',195,sans(26),64,ink,1.1,-70);
    text('ft',195,'bold italic 25px "Times New Roman", serif',18,ink,.3,-25);
    text('=',194,sans(22),15,ink,0,3);
    text('300',195,sans(26),48.5,ink,1.12,46);
    text('m',195,'bold italic 25px "Times New Roman", serif',22,ink,.25,88);
    text('SUPERLATIVE CHRONOMETER',227,sans(21.5),348,ink,.64);
    text('OFFICIALLY CERTIFIED',258,sans(21.5),270,ink,.6);
  }else{
    coronet(0,-383,blue?109:99);
    text('ROLEX',-274,'bold 54px "Times New Roman", serif',217,ink,1.7);
    text('OYSTER PERPETUAL',-237,sans(24),273,ink,.9);
    if(blue){
      text('DATEJUST',-200,sans(26),159,ink,1.3);
      text('SUPERLATIVE CHRONOMETER',223,sans(21),344,ink,.76);
      text('OFFICIALLY CERTIFIED',254,sans(21),261,ink,.75);
    }else{
      text('SUPERLATIVE CHRONOMETER',-205,sans(20.8),339,ink,.67);
      text('OFFICIALLY CERTIFIED',-175,sans(20.8),264,ink,.78);
      text('COSMOGRAPH',-143,sans(22.8),187,ink,.96);
    }
  }
  const swissY=468;
  for(const side of [-1,1]){
    at(side*48,Math.sqrt(swissY*swissY-48*48),-.102*side,()=>{
      text(side<0?'SWISS':'MADE',6,sans(15),side<0?55:52,ink,1.08);
    });
  }
  coronet(0,swissY+1,17,true);
  disk(1.3,2,52,radial(1.3,2,52,0,'rgba(0,2,6,.68)',.39,'rgba(0,2,6,.46)',
    .65,'rgba(0,2,6,.077)',1,'transparent'));

  if(!panda){
    at(351,0,0,()=>{
      // Deep-cut calendar window, below the raised metal chamfer. The date
      // is printed on the recessed wheel. The optical lens sits on the glass.
      c.save();shade(7.7,4.5,.74);
      rounded(149,112.5,4.5,'#090c0e');c.restore();
      rounded(137,101,1,linear(0,-51,0,51,
        0,'#8d8e8d',.065,'#d3d2ce',.22,'#f8f8f4',.65,'#fffefa',1,'#e6e6e2'));
      rounded(137,101,1,linear(-68,0,68,0,0,'rgba(39,44,42,.32)',.073,'rgba(92,94,96,.02)',
        .8,'rgba(33,41,55,0)',1,'rgba(4,5,6,.13)'));
      rounded(137,101,1,linear(-45,-50,-38,-22,0,'rgba(13,15,19,.37)',.48,'rgba(30,33,37,.07)',1,'rgba(33,41,55,0)'));
      text('28',33,sans(93,500),102,'#090b0e',.26);
      rounded(135.5,99.5,1);stroke('rgba(30,36,40,.52)',1.1);
    });
  }
  c.restore();
}
