import * as T from 'three';
import {pista,tramo,suave,mezclar,limitar,lineal,acelera,frena,golpe,ventana,LATIDO} from './guion.js';
import {crearJBL,encuadrar} from './jbl.js';
import {crearAgua,TAPA} from './agua.js';
import {Secuencia} from './secuencia.js';
import {juegos} from './cuadros.js';

// Todo el recorrido es un solo escenario fijo. «s» son pantallas de scroll:
// la imagen depende solo de s, así que subir es ver lo mismo al revés.
export const LARGO=20.18;        // pantallas de scroll
export const PASO=.86;          // cuánto scroll real vale cada una
// El giro en que el metal se pinta dura lo mismo que en la película original: 38 cuadros a 24 por segundo.
const PINTA=[9.05,9.82],DURA=1.72;
// Las escenas naranjas y ese giro van más despacio que el resto: [scroll, momento del guion].
const RITMO=[[0,0],[3.9,3.9],[5.1,4.7],[5.65,5.2],[6.65,6],[8,7],[10.05,PINTA[0]],[11.8,PINTA[1]],[20.18,18.2]];
const cruzar=(v,de,a)=>{
  if(v<=0)return v;
  let i=0;while(i<RITMO.length-2&&v>RITMO[i+1][de])i++;
  const p=RITMO[i],q=RITMO[i+1];return p[a]+(v-p[de])*(q[a]-p[a])/(q[de]-p[de]);
};
export const aGuion=u=>cruzar(u,0,1),aScroll=v=>cruzar(v,1,0);
// La tapa se cierra acá. Desde este punto la lata es la del modelo 3D.
const CIERRA=11.44,PASE=[11.47,11.64];
// Y acá el disco de aluminio, que hasta entonces es 3D, pasa a ser el primer cuadro.
const POSA=[6.84,6.94];

// ---------- JBL ----------
// Posición de cada pieza abierta, en milímetros sobre el eje de la copa y
// contada desde la membrana. Negativo es hacia la cabeza.
const DESPIECE={
  almohadilla_D:[-14.6,-152,0],tela_D:[-6.9,-113,.05],marco_D:[-3.1,-85,.1],tornillos_D:[1.5,-66,.14],bafle_D:[-1.6,-48,.18],
  diafragma_D:[0,0,.3],bobina_D:[2.3,21,.3],iman_D:[2.9,42,.27],placa_D:[12,88,.2],
  carcasa_D:[9.2,132,.12],botones_D:[13.2,136,.12],brazo_D:[14,172,.06],bisagra_D:[12,170,.06],terminal_D:[11,169,.06],tapa_D:[17.8,212,.02],logo_D:[22.3,220,0]
};
const PARLANTE=/^(diafragma|bobina|iman)_D$/;
// [pieza, punto en mm sobre el modelo, texto, lado, largo de la línea]
const ROTULOS=[
  ['almohadilla_D',[49,-49,0],'Almohadilla',1,.055],
  ['tela_D',[56.7,-34,0],'Tela',1,.17],
  ['bafle_D',[61,-47,0],'Rejilla',1,.06],
  ['diafragma_D',[63.6,19.8,0],'Membrana<u>, 40 mm</u>',-1,.17],
  ['bobina_D',[66,-8.3,0],'Bobina',1,.17],
  ['iman_D',[66.5,20.6,0],'Imán',-1,.08],
  ['placa_D',[75.6,-26,0],'Placa<u> Bluetooth</u>',1,.13],
  ['carcasa_D',[72,49,0],'Carcasa',-1,.07],
  ['tapa_D',[81,-28,0],'Tapa',1,.09],
];

const guionJBL=vertical=>({
  giro:pista([[-1,[4,-16,0]],[0,[4,-7,0],lineal],[.9,[5,3,0],lineal],[1.55,[-2.8,49,-4.7]],[2.05,[-2.4,45.5,-4.3],lineal],
    [2.9,vertical?[3,37,61]:[7,35,11.5]],[3.45,vertical?[3,42,60]:[7.4,40,11],lineal],[4.0,[-7,54,5]],[4.26,[-9,58,6],lineal],[4.66,[9,90,0]],[4.98,[9,90,0]],[5.44,[-2.8,49,-4.7]],[6.4,[-1.6,42,-4],lineal]]),
  alto:pista([[-1,.27],[.9,.262,lineal],[1.55,.244],[2.05,.247,lineal],[2.9,.263],[3.45,.256,lineal],[4.0,.064],[4.24,.078,lineal],[4.66,.150],[5.02,.205],[5.44,.252],[6.0,.246,lineal]]),
  ancho:pista([[-1,.215],[.9,.21,lineal],[1.55,.196],[2.05,.2,lineal],[2.9,.27],[3.45,.264,lineal],[4.0,.054],[4.24,.062,lineal],[4.66,.112],[5.02,.16],[5.44,.2],[6.0,.196,lineal]]),
  ancla:pista(vertical
    ?[[0,[.5,.4]],[.9,[.5,.4]],[1.55,[.5,.35]],[2.05,[.5,.35]],[2.9,[.47,.335]],[3.45,[.47,.335]],[4.0,[.52,.36]],[4.72,[.5,.35]],[5.35,[.5,.36]]]
    :[[0,[.5,.455]],[.9,[.5,.455]],[1.55,[.715,.5]],[2.05,[.715,.5]],[2.9,[.525,.58]],[3.45,[.525,.58]],[4.0,[.715,.5]],[4.72,[.70,.5]],[5.35,[.715,.5]]]),
  estudio:pista([[.3,0],[1.4,1],[2.05,1],[2.85,1.35],[3.5,1.35],[4.05,1]]),
  env:pista([[-1,0],[.45,.015],[1.4,.43],[2.05,.43],[2.85,.72],[3.5,.72],[4.0,.70],[4.5,.62],[5.0,.38]]),
  contorno:pista([[-1,.1],[-.2,.3],[.55,1],[.95,1],[1.55,.07],[2.05,.07],[2.8,.1],[4,0]]),
  rebote:pista([[4.44,0],[4.72,1],[6.04,1],[6.34,.0]]),
  key:pista([[.4,0],[1.4,1.78],[2.05,1.78],[2.85,2.4],[3.5,2.4],[4.0,1.7]]),
  kicker:pista([[-1,.2],[.55,.65],[1.4,2.45],[2.05,2.45],[2.85,3.2],[4.0,2.2]]),
  edge:pista([[.5,0],[1.4,1.18],[2.85,1.6],[4.0,1.2]]),
  luzGira:pista([[.4,-1.15],[1.55,0],[2.05,.28,lineal],[2.9,.1],[3.45,.32,lineal],[4.0,-.1],[4.6,.25,lineal],[5.35,0],[6.4,.35,lineal]]),
  abre:pista([[2.05,0],[2.95,1],[3.45,1.05,lineal],[4,2],[4.66,2],[5.1,0]]),
  retira:pista([[2.05,0],[2.85,1],[4.92,1],[5.4,0]]),
  // Los anillos: cuánto suben, cuánta luz se escapa, hasta dónde llega el naranja y el silencio.
  sube:pista([[3.84,0],[4.2,.0105],[4.62,.014],[4.9,.007],[5.3,.008],[5.96,.024,lineal]]),
  brasa:pista([[3.82,0],[4.12,1]]),
  frente:pista([[4.34,-3],[4.76,27,lineal]]),
  silencio:pista([[6.02,-4],[6.56,26,lineal]]),
  fondo:pista([[4.9,0],[5.1,.13]]),
  apaga:pista([[6.04,0],[6.30,1]]),
  // La tapa: se suelta, vuela y aterriza como disco.
  suelta:pista([[5.99,0],[6.10,1,frena]]),
  vuela:pista([[6.08,0],[6.80,1,lineal]]),
});

// ---------- Lata ----------
// Arranca y frena en 140 milésimas y en el medio va pareja, igual que en la página original.
const pelicula=t=>{const r=.14/DURA,v=1/(1-r);return t<r?v*t*t/(2*r):t>1-r?1-v*(1-t)*(1-t)/(2*r):v*(t-r/2)};
const guionLata=vertical=>({
  // Numeración original de la secuencia. Cada tramo se mueve y después deja leer.
  cuadro:pista([[7,25],[7.72,46],[7.95,46],[8.72,84],[PINTA[0],84.2],[PINTA[1],121.6,pelicula],[10.1,121.9],[10.95,143],[11.16,143.2],[CIERRA,149,acelera],[11.9,162]]),
  foco:pista([[6.4,[473,550]],[7.05,[473,550]],[7.6,[478,530]],[8.05,[480,530]],[8.7,[482,524]],[9.05,[482,524]],[9.8,[480,590]],[10,[480,590]],
    [10.45,vertical?[481,430]:[481,392]],[10.95,vertical?[481,430]:[481,400]],[CIERRA-.04,[479,470]]]),
  escala:pista(vertical
    ?[[6.4,.40],[7.05,.40],[7.6,.55],[8.05,.56],[8.7,.62],[9.05,.62],[9.8,.62],[10,.62],[10.45,.86],[10.95,.88],[CIERRA-.04,.78]]
    :[[6.4,.655],[7.05,.655],[7.6,.98],[8.05,1],[8.7,1.02],[9.05,1.02],[9.8,.97],[10,.97],[10.45,1.36],[10.95,1.4],[CIERRA-.04,1.14]]),
  ancla:pista(vertical
    ?[[6.4,[.5,.66]],[7.05,[.5,.66]],[7.6,[.5,.66]],[10,[.5,.67]],[10.45,[.5,.62]],[10.95,[.5,.62]],[CIERRA-.04,[.5,.62]]]
    :[[6.4,[.5,.70]],[7.05,[.5,.70]],[7.54,[.7,.51]],[8.05,[.7,.51]],[8.7,[.71,.5]],[10,[.71,.5]],[10.45,[.72,.45]],[10.95,[.72,.45]],[CIERRA-.04,[.715,.48]]]),
});
const guionAgua=vertical=>({
  frente:pista([[13.5,1],[13.98,0]]),
  p:pista([[13.55,0],[14.9,.5,lineal]]),
  sube:pista([[13.12,0],[13.52,.40],[13.98,0,acelera]]),
  // De la tapa recién cerrada a la lata de frente.
  tapa:pista([[PASE[1]-.02,1],[12.16,0]]),
  crece:pista([[11.72,0],[12.34,1]]),
  fondo:pista([[12.92,0],[13.5,.8],[14.3,1]]),
  firma:pista([[13.5,0],[14.3,1],[15.5,1],[15.95,0]]),
  giro:pista([[12.16,0],[12.85,.2,lineal],[13.4,0]]),
  // Alto de la lata en pantalla.
  alto:pista(vertical?[[12.16,.51],[12.56,.79],[12.85,.82,lineal],[13.22,.5]]:[[12.16,.74],[12.56,1.44],[12.85,1.49,lineal],[13.22,.67]]),
  libre:pista([[13.1,0],[13.9,1]]),
  zoom:pista(vertical?[[15.5,1],[16.05,.94]]:[[15.5,1],[16.05,.80]]),
  ancla:pista(vertical?[[12.16,[.5,.67]],[12.56,[.44,.80]],[12.85,[.44,.82],lineal],[13.22,[.5,.6]],[13.52,[.5,.6]],[13.98,[.5,.5]],[15.5,[.5,.5]],[16.05,[.5,.62]]]
    :[[12.16,[.705,.5]],[12.56,[.755,.68]],[12.85,[.755,.70],lineal],[13.22,[.7,.5]],[13.52,[.7,.5]],[13.98,[.5,.5]],[15.5,[.5,.5]],[16.05,[.69,.52]]]),
  barrido:pista([[11.62,-.35],[12.2,-.05],[12.85,.5,lineal],[13.4,0]]),
  // Divisiones del cierre: entra el boceto y después pasan malla, material y luz.
  a:pista(vertical?[[15.62,0],[16.1,1],[16.3,1],[16.72,.27],[17.2,.25,lineal],[17.7,0]]:[[15.62,0],[16.1,1],[16.3,1],[16.72,.50],[17.2,.485,lineal],[17.72,0]]),
  b:pista(vertical?[[15.62,0],[16.1,1],[16.36,1],[16.78,.52],[17.2,.5,lineal],[17.75,0]]:[[15.62,0],[16.1,1],[16.36,1],[16.78,.665],[17.2,.65,lineal],[17.78,0]]),
  c:pista(vertical?[[15.62,0],[16.1,1],[16.42,1],[16.84,.77],[17.2,.75,lineal],[17.8,0]]:[[15.62,0],[16.1,1],[16.42,1],[16.84,.83],[17.2,.815,lineal],[17.84,0]]),
});

export function crearHistoria(raiz,{reducido,despertar}){
  const $=q=>raiz.querySelector(q),$$=q=>[...raiz.querySelectorAll(q)];
  const escenario=$('.escenario'),lienzo=$('.lienzo');
  const lata=$('canvas.lata'),ctx=lata.getContext('2d');
  const textos=$$('.escena').map(el=>({el,de:+el.dataset.de,a:+el.dataset.a}));
  const rotulos=$('.rotulos'),cierre=$('.cierre'),cierreTinta=$('.cierre .tinta'),cierreLuz=$('.cierre .luz'),etapas=$$('.etapa'),filos=$$('.filo');
  const angosto=matchMedia('(pointer: coarse), (max-width: 760px)').matches;
  const juego=angosto?juegos.celular:juegos.escritorio;
  const secuencia=new Secuencia({carpeta:angosto?'media/recorrido/lata-m/':'media/recorrido/lata/',...juego,ventana:angosto?5:8,alCambiar:()=>{sucio=true;despertar()}});

  let W=1,H=1,vertical=false,JB=guionJBL(false),LA=guionLata(false),AG=guionAgua(false);
  let s=0,meta=0,listo=false,sucio=true;
  let jbl=null,agua=null,tinte=0,tinteMeta=0;

  // ---------- medidas ----------
  function medir(){
    const w=escenario.clientWidth,h=escenario.clientHeight;
    if(!w||!h)return;
    W=w;H=h;calce=null;tope=parseFloat(getComputedStyle(escenario).top)||0;
    const v=W/H<.92;
    if(v!==vertical){vertical=v;JB=guionJBL(v);LA=guionLata(v);AG=guionAgua(v)}
    raiz.classList.toggle('vertical',v);raiz.classList.toggle('bajo',!v&&H<480);
    const d=Math.min(devicePixelRatio||1,2),cw=Math.round(W*d),ch=Math.round(H*d);
    if(lata.width!==cw||lata.height!==ch){lata.width=cw;lata.height=ch}
    sucio=true;listo=false;despertar();
  }
  new ResizeObserver(medir).observe(escenario);
  let tope=0;
  const leer=()=>aGuion(limitar((tope-raiz.getBoundingClientRect().top)/(H*PASO),-1.2,LARGO));

  function cajaLata(q){
    const k=LA.escala(q)*H/1080*(vertical?1:Math.min(1,(W/H)/1.52)),[fx,fy]=LA.foco(q),[ax,ay]=LA.ancla(q);
    return {k,x:ax*W-fx*k,y:ay*H-fy*k,cx:ax*W,cy:ay*H};
  }
  // Elipse del disco en el primer cuadro: centro, semiejes y ángulo, en píxeles del cuadro.
  const DISCO={cx:473.4,cy:550.2,a:437.3,b:323.4,ang:(95.6-90)*Math.PI/180};

  let sPintado=NaN;
  function pintarLata(t){
    if(s>=6.8&&s<13.7)lata.style.transform=`translateY(${(reducido()?0:Math.sin(t*.9)*H*.0035*tramo(s,7,7.6)*(1-tramo(s,11,11.3))).toFixed(2)}px)`;
    if(s===sPintado&&!sucio)return;
    sPintado=s;sucio=false;
    const d=lata.width/W;
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,lata.width,lata.height);
    if(s<(jbl?POSA[0]:6.5)||s>(agua?PASE[1]+.01:13.6)){
      lata.style.visibility='hidden';
      // Mientras vuela la moneda, el primer cuadro ya se necesita como textura.
      if(s>4.6&&s<7){const hay=secuencia.en(0);if(hay&&hay.i===0)jbl?.moneda.pintar(hay.imagen)}else secuencia.soltar();
      return;
    }
    lata.style.visibility='visible';
    ctx.setTransform(d,0,0,d,0,0);ctx.imageSmoothingQuality='high';
    const c=cajaLata(s),y=c.y;
    const pos=secuencia.posicion(LA.cuadro(s)),hay=secuencia.en(pos);
    if(!hay)return;
    const {imagen}=hay,iw=960*c.k,ih=1080*c.k;
    // El primer cuadro entra sobre el disco 3D, que ya está en la misma pose.
    const entra=jbl?tramo(s,...POSA):tramo(s,6.5,6.8);
    if(entra<=0)return;
    // En vertical se ve el borde de arriba del cuadro: ahí el chorro aparece de a poco.
    let corte=0;
    if(y>0&&pos>secuencia.posicion(122)&&pos<secuencia.posicion(142)){
      const n=14,fino=v=>Math.round((y+v*ih)*d)/d;corte=.15;
      for(let i=0;i<n;i++){
        const a=corte*i/n,b=corte*(i+1)/n;ctx.globalAlpha=suave((i+.5)/n);
        ctx.drawImage(imagen,0,a*imagen.height,imagen.width,(b-a)*imagen.height,c.x,fino(a),iw,fino(b)-fino(a));
      }
    }
    ctx.globalAlpha=entra;
    ctx.drawImage(imagen,0,corte*imagen.height,imagen.width,(1-corte)*imagen.height,c.x,y+corte*ih,iw,(1-corte)*ih);ctx.globalAlpha=1;
    // Al final, una franja de luz la cambia por la lata en 3D.
    const pase=agua?tramo(s,...PASE):0;
    if(pase>0){
      const x0=c.x+mezclar(.18,.82,pase)*iw,ancho=iw*.05;
      const g=ctx.createLinearGradient(x0-ancho,0,x0+ancho,ih*.03);
      g.addColorStop(0,'#000');g.addColorStop(1,'#0000');
      ctx.globalCompositeOperation='destination-out';ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
      ctx.globalCompositeOperation='source-over';
    }
  }

  // ---------- JBL ----------
  const v3=new T.Vector3(),q4=new T.Quaternion(),q5=new T.Quaternion(),lateral=new T.Vector3(),pivote=new T.Vector3(),ejeY=new T.Vector3(0,1,0);
  let centro,etiquetas=[];
  function prepararJBL(){
    const p=jbl.piezas.diafragma_D;
    jbl.raiz.updateMatrixWorld(true);
    centro=new T.Box3().setFromObject(p,true).getCenter(new T.Vector3());
    const placa=jbl.piezas.placa_D;
    placa.userData.centro=new T.Box3().setFromObject(placa,true).getCenter(new T.Vector3());
    for(const z of Object.values(jbl.piezas))z.userData.giro=z.quaternion.clone();
    for(const [pieza,mm,texto,lado,largo] of ROTULOS){
      const el=document.createElement('div');el.className='rotulo '+(lado<0?'arriba':'abajo')+(/Tapa|Tela/.test(texto)?' ancho':'');
      el.innerHTML='<i></i><span>'+texto+'</span>';rotulos.append(el);
      const z=jbl.piezas[pieza];
      etiquetas.push({el,z,lado,largo,punto:new T.Vector3(...mm).multiplyScalar(.001).divide(z.scale)});
    }
  }
  function posarJBL(t,x,y){
    const {piezas,raiz:r,scene,camera,control,luces}=jbl,quieto=reducido();
    const abre=JB.abre(s),e1=limitar(abre),e2=limitar(abre-1),retira=JB.retira(s);
    const g=JB.giro(s),aire=quieto?0:1,flota=aire*(1-.8*e1);
    r.rotation.set(T.MathUtils.degToRad(g[0]+.7*Math.sin(t*.84)*flota-y*1.6*aire),
      T.MathUtils.degToRad(g[1]+1.1*Math.sin(t*.63+.8)*flota+x*2.6*aire*(1-e2)),
      T.MathUtils.degToRad(g[2]+.7*Math.sin(t*1.05)*flota),'ZXY');
    r.position.set(0,.0022*Math.sin(t*1.05)*flota,0);
    q5.copy(r.quaternion).invert();
    for(const [nombre,z] of Object.entries(piezas)){
      const u=z.userData;z.position.copy(u.base);z.visible=true;
      const d=DESPIECE[nombre];
      if(d){
        const w=suave(tramo(e1,d[2],d[2]+.68));
        let mm=(d[1]-d[0])*w;
        // Al cerrar, la tela sube desde abajo: si volviera por el eje taparía toda la pantalla.
        if(nombre==='tela_D'&&s>4.3){
          mm=(d[1]-d[0])*.35*suave(limitar(abre));
          z.position.add(lateral.set(0,-.3*suave(limitar(abre/1.25)),0).applyQuaternion(q5));
          if(abre>1.5)z.visible=false;
        }else if(s>4.3&&d[1]>0&&!PARLANTE.test(nombre)){
          // Las de atrás ya están en su lugar, tapadas por los anillos.
          mm=9*(1-suave(tramo(s,4.9,5.06)));
        }else if(e2>0){
          if(PARLANTE.test(nombre))mm*=1-e2;
          else{mm+=Math.sign(d[1])*e2*e2*620;if(e2>.97)z.visible=false}
        }
        z.position.addScaledVector(u.eje,mm*.001);
        if(nombre==='placa_D'){
          // Media vuelta para mostrar el lado de los componentes.
          q4.setFromAxisAngle(ejeY,Math.PI*w);pivote.copy(u.centro).addScaledVector(u.eje,mm*.001);
          z.position.sub(pivote).applyQuaternion(q4).add(pivote);
          z.quaternion.copy(q4).multiply(u.giro);
        }
      }else if(retira>0){
        const lejos=retira*retira;
        if(nombre.endsWith('_I')){
          // Se va por su eje, abriéndose. Vuelve desde el costado de la pantalla, sin cruzar la otra copa.
          if(s<4)z.position.x-=lejos*.62;else z.position.add(lateral.set(-.42*lejos,0,0).applyQuaternion(q5));
        }else z.position.y+=lejos*.46;
        if(retira>.98)z.visible=false;
      }
    }
    // La bobina empuja la membrana con cada golpe.
    const late=quieto?.35*ventana(s,3.86,4.08,4.9,5.02):ventana(s,3.86,4.08,4.9,5.02)*golpe(t);
    control.golpe.value=late;
    piezas.bobina_D.position.addScaledVector(piezas.bobina_D.userData.eje,-late*.0011);
    jbl.adentro.visible=s>2.04&&s<5.14;
    const apaga=JB.apaga(s);control.apaga.value=apaga;jbl.modelo.visible=true;
    for(const n of ['tapa_I','logo_I'])piezas[n].matrixAutoUpdate=true;

    r.updateMatrixWorld(true);
    // Foco: del auricular entero al eje de la copa y a la membrana.
    const haciaEje=suave(tramo(s,2.1,2.85))*(1-suave(tramo(s,5.0,5.44))),alMedio=suave(tramo(s,2.1,2.85))*(1-suave(tramo(s,3.5,4.02)));
    v3.set(0,mezclar(.052,.045,tramo(s,.9,1.5)),0);
    const eje=piezas.diafragma_D.userData.eje;
    v3.lerp(centro,haciaEje).addScaledVector(eje,alMedio*(vertical?.022:.027));
    v3.applyMatrix4(r.matrixWorld);
    const ancho=vertical?JB.ancho(s):Math.max(JB.alto(s)*W/H,s>2.05&&s<4?JB.alto(s)*1.6:0);
    encuadrar(camera,v3,ancho,JB.ancla(s),W,H);

    control.tinte.value=tinte;
    control.estudio.value=JB.estudio(s);control.contorno.value=JB.contorno(s);control.rebote.value=JB.rebote(s);
    control.deriva.value=JB.luzGira(s)*1.4+.12*Math.sin(t*.5)*aire;
    scene.environmentIntensity=JB.env(s);
    scene.environmentRotation.set(.26,1.27+JB.luzGira(s)+.05*Math.sin(t*.4)*aire,-.25);
    luces.key.intensity=JB.key(s);luces.kicker.intensity=JB.kicker(s);luces.edge.intensity=JB.edge(s);
    luces.fill.intensity=.22*limitar(JB.estudio(s));
    posarAnillos(t);posarMoneda(t);
  }

  // Los anillos salen del borde de la membrana, en su mismo plano. Cuando el auricular se arma
  // quedan de frente a la cámara, unos centímetros detrás.
  const NORMAL=new T.Vector3(0,0,1),boca=new T.Vector3(),mira=new T.Vector3(),q6=new T.Quaternion(),q7=new T.Quaternion();
  function posarAnillos(t){
    const {anillos:{grupo,u},piezas,raiz:r,camera}=jbl;
    grupo.visible=s>3.82&&s<6.62;
    if(!grupo.visible)return;
    const quieto=reducido(),d=piezas.diafragma_D,plano=suave(tramo(s,4.62,4.94)),lleva=suave(tramo(s,5.0,5.44));
    boca.set(.0643,0,0).applyQuaternion(d.quaternion).add(d.position).applyMatrix4(r.matrixWorld);
    mira.set(-1,0,0).applyQuaternion(d.quaternion).applyQuaternion(r.quaternion).normalize();
    q6.setFromUnitVectors(NORMAL,mira);q7.identity();grupo.quaternion.copy(q6).slerp(q7,plano);
    grupo.position.copy(boca).lerp(v3.set(.004,.012,0).applyMatrix4(r.matrixWorld),lleva);
    grupo.position.z-=JB.fondo(s);
    grupo.updateMatrixWorld(true);
    u.uT.value=quieto?.24:(t*LATIDO)%1;u.uFlujo.value=quieto?.3:(t*.26)%1;
    jbl.control.ondas.value.set(grupo.position.x,grupo.position.y,Math.min(grupo.position.z,-.05),u.uT.value);
    u.uAmp.value=JB.sube(s);u.uLuz.value=JB.brasa(s);u.uFrente.value=JB.frente(s);u.uSilencio.value=JB.silencio(s);
    u.uCresta.value=.012*ventana(s,4.34,4.40,4.70,4.76)+.015*ventana(s,6.0,6.06,6.48,6.56);
    const polvo=ventana(s,3.86,4.06,4.46,4.62);jbl.anillos.polvo.visible=polvo>.01;
    u.uPolvo.value=polvo;u.uTiempo.value=quieto?0:t%1000;u.uPunto.value=u.uPantalla.value.y;
    u.uGira.value=t*.10*(quieto?0:1)+s*.5;
    // Zona de lectura: a la izquierda en horizontal, abajo en vertical.
    u.uCalma.value.set(...(vertical?[-.1,-.62,1.25,.62]:[-.62,-.02,.62,.80]));
    u.uCalmaK.value=ventana(s,3.86,4.0,4.5,4.6)*.85+ventana(s,5.02,5.24,5.98,6.08);
    u.uSombraK.value=.86*suave(tramo(s,4.96,5.2))*(1-suave(tramo(s,6.02,6.2)));
  }
  let vueltas=0,sSombra=NaN;
  function sombra(renderer){
    const {anillos:{u,sombrear},moneda,adentro,scene,raiz:r}=jbl;
    if(u.uSombraK.value<=0)return;
    // Con el scroll quieto alcanza con renovarla cada tanto: el auricular apenas flota.
    if(Math.abs(s-sSombra)<1e-4&&vueltas++%6)return;
    sSombra=s;
    sombrear(renderer,scene,v3.set(0,.045,0).applyMatrix4(r.matrixWorld),[jbl.anillos.grupo,moneda.disco,adentro]);
  }

  // La tapa se suelta, gira como una moneda y aterriza en la pose del primer cuadro.
  const K0=new T.Matrix4(),K1=new T.Matrix4(),K2=new T.Matrix4(),inv=new T.Matrix4(),p0=new T.Vector3(),p1=new T.Vector3(),ejeT=new T.Vector3(),q0=new T.Quaternion(),q1=new T.Quaternion(),esc=new T.Vector3(),eu=new T.Euler();
  const bx=new T.Vector3(),by=new T.Vector3();
  function posarMoneda(t){
    const {moneda:{disco,u,calzar},piezas,raiz:r,camera,anillos}=jbl;
    const suelta=JB.suelta(s),vuela=JB.vuela(s);
    disco.visible=false;
    if(suelta<=0||s>POSA[1]+.04)return;
    const c=cajaLata(6.9),k=c.k;
    const fin=calzar(camera,W,H,{x:c.x+DISCO.cx*k,y:c.y+DISCO.cy*k,a:DISCO.a*k,b:DISCO.b*k,ang:DISCO.ang},{x:c.x,y:c.y,w:960*k,h:1080*k});
    // Reposo: centro y ejes de la tapa en el auricular.
    const tapa=piezas.tapa_I;
    p0.set(-.0828,0,0).applyQuaternion(tapa.quaternion).add(tapa.position).applyMatrix4(r.matrixWorld);
    ejeT.set(-1,0,0).applyQuaternion(tapa.quaternion).applyQuaternion(r.quaternion).normalize();
    by.set(0,1,0).applyQuaternion(tapa.quaternion).applyQuaternion(r.quaternion).normalize();
    bx.crossVectors(by,ejeT).normalize();by.crossVectors(ejeT,bx);
    q0.setFromRotationMatrix(K0.makeBasis(bx,by,ejeT));
    K0.compose(p0,q0,esc.set(1,1,1));
    // Vuelo: primero mira a cámara y después da la vuelta sobre su diámetro.
    const w=suave(vuela),gira=mezclar(vuela*vuela*(3-2*vuela),1-(1-vuela)**2.2,.35);
    const frente=suave(limitar(vuela/.42)),alfa=(fin.tau-2*Math.PI)*suave(tramo(vuela,.10,1)*.86+.14*gira*tramo(vuela,.1,.4));
    q1.setFromEuler(eu.set(alfa,0,fin.rho*suave(tramo(vuela,.3,1)),'ZXY'));
    q4.identity();q5.copy(q0).slerp(q4,frente);q1.multiply(q5);
    p1.set(camera.position.x+fin.x,camera.position.y+fin.y,camera.position.z-fin.d);
    p0.addScaledVector(ejeT,.024*suelta*(1-w));
    p0.lerp(p1,w);p0.y=mezclar(p0.y,p1.y,suave(tramo(vuela,.05,.6)));
    // De canto cambia la tapa de plástico por el disco: antes se va afinando.
    const canto=limitar(-alfa/(Math.PI/2)),metal=canto>=1;
    K1.compose(p0,q1,esc.set(1,1,metal?1:mezclar(1,.13,suave(canto))));
    if(metal){
      disco.visible=true;disco.matrix.copy(K1);disco.matrixWorldNeedsUpdate=true;
      u.pinta.value=suave(tramo(s,6.66,6.80));
      u.corre.value=1.5*Math.sin(alfa*1.5+.6);
    }
    inv.copy(K0).invert();
    for(const n of ['tapa_I','logo_I']){
      const z=piezas[n];z.visible=!metal;
      if(metal)continue;
      z.updateMatrix();
      K2.multiplyMatrices(r.matrixWorld,z.matrix).premultiply(inv).premultiply(K1);
      z.matrix.copy(r.matrixWorld).invert().multiply(K2);
      z.matrixAutoUpdate=false;z.matrixWorldNeedsUpdate=true;
    }
    // Con todo negro, del auricular no queda nada que dibujar salvo la tapa.
    if(JB.apaga(s)>=1)for(const [n,z] of Object.entries(piezas))if(n!=='tapa_I'&&n!=='logo_I')z.visible=false;
  }
  function ponerRotulos(){
    if(s<2.3||s>3.9)return;
    for(const {el,z,lado,largo,punto} of etiquetas){
      v3.copy(punto).applyMatrix4(z.matrixWorld).project(jbl.camera);
      const px=(v3.x*.5+.5)*W,py=(.5-v3.y*.5)*H;
      el.style.transform=`translate(${px.toFixed(1)}px,${py.toFixed(1)}px)`;
      el.style.setProperty('--largo',(vertical?W*(.05+largo*.5):largo*H).toFixed(1)+'px');
    }
  }

  // Entre el disco y la tapa cerrada manda la secuencia de cuadros: el lienzo 3D no se ve.
  function ponerLienzo(){
    lienzo.style.visibility=(s<POSA[1]+.04&&jbl)||(s>PASE[0]-.01&&agua)?'visible':'hidden';
  }

  // ---------- sin 3D ----------
  const fotos=$$('.foto').map(el=>({el,de:+el.dataset.de,a:+el.dataset.a})),tecnicas=$$('.tecnica');
  function ponerFotos(){
    const falta=s<6.5?!jbl:s>12&&!agua;
    raiz.classList.toggle('con-fotos',falta);
    if(!falta)return;
    for(const f of fotos){
      const v=ventana(s,f.de-.12,f.de+.08,f.a-.08,f.a+.12);
      if(v>.01&&!f.el.src)f.el.src=f.el.dataset.src;
      f.el.style.opacity=v.toFixed(3);
    }
    // El cierre por capas también existe en fotos: cuatro imágenes con el mismo encuadre.
    const cierra=s>15.3;
    const k=[0,AG.a(s),AG.b(s),AG.c(s),1];
    tecnicas.forEach((el,i)=>{
      if(s>14&&!el.src)el.src=el.dataset.src;
      el.style.visibility=cierra?'visible':'hidden';
      el.style.clipPath=`inset(0 ${((1-k[i+1])*100).toFixed(3)}% 0 ${(k[i]*100).toFixed(3)}%)`;
      el.style.opacity=i===3?suave(tramo(s,15.3,15.6)).toFixed(3):1;
    });
  }

  // ---------- textos ----------
  let escena=-2;
  function ponerTextos(){
    let n=-1;
    textos.forEach((t,i)=>{if(s>=t.de&&s<t.a)n=i});
    if(n!==escena){
      textos.forEach(({el},i)=>{
        const activa=i===n;
        el.classList.toggle('activa',activa);
        el.classList.toggle('paso',!activa&&i<n);
        el.toggleAttribute('inert',!activa);
      });
      escena=n;
    }
    rotulos.classList.toggle('ver',s>2.78&&s<3.56&&!!jbl);
    const claro=s>4.6&&s<6.24;
    raiz.classList.toggle('sobre-naranja',claro);
    const avance=limitar(tramo(s,7.05,12.8));
    raiz.style.setProperty('--avance',(4+96*avance).toFixed(1)+'%');
  }

  // ---------- el dato técnico de cada etapa, tomado del propio modelo ----------
  const dato=$('.dato'),miles=n=>Math.round(n).toLocaleString('es-AR');let dicho='';
  function ponerDato(){
    let d='';
    if(agua){
      if(s>7.36&&s<8.0)d='segmentos  158';
      else if(s>8.2&&s<9.08)d='triángulos  '+miles(agua.triangulos*suave(tramo(s,8.12,8.72)));
      else if(s>9.22&&s<10.12)d='imagen  4096 × 4096 px';
      else if(s>10.32&&s<11.32)d='ior  1.333';
      else if(s>11.86&&s<12.84)d='gotas  '+miles(agua.gotas*limitar(AG.crece(s)))+'\ndraw calls  1';
    }
    if(d===dicho)return;
    dicho=d;dato.classList.toggle('ver',!!d);
    if(d)dato.innerHTML=d.split('\n').map(l=>{const [a,b]=l.split('  ');return `<span>${a}</span><b>${b}</b>`}).join('');
  }

  // ---------- cierre por capas ----------
  function ponerCierre(){
    const ver=s>15.62;
    cierre.classList.toggle('ver',ver);
    if(!ver)return;
    const k=[0,AG.a(s),AG.b(s),AG.c(s),1];
    const pct=v=>(v*100).toFixed(3)+'%';
    cierreTinta.style.clipPath=`inset(0 ${pct(1-k[1])} 0 0)`;
    cierreLuz.style.clipPath=`inset(0 0 0 ${pct(k[1])})`;
    cierre.classList.toggle('uno',s>15.98);
    cierre.classList.toggle('dos',s>17.38);
    cierre.classList.toggle('fin',s>17.72);
    etapas.forEach((el,i)=>{
      const ancho=(k[i+1]-k[i])*W,x=k[i]*W;
      el.style.transform=`translateX(${x.toFixed(1)}px)`;
      el.style.width=Math.max(0,ancho).toFixed(1)+'px';
      el.classList.toggle('ver',s>16.2&&s<17.84&&ancho>(vertical?62:120));
    });
    filos.forEach((el,i)=>{const v=k[i+1];el.style.transform=`translateX(${(v*W).toFixed(1)}px)`;el.style.opacity=v>.002&&v<.998?1:0});
  }

  // ---------- agua ----------
  let calce=null;
  function calzar(){
    // La lata 3D arranca en el lugar y el tamaño exactos del cuadro en que se cierra la tapa.
    const m=agua.medida(W/H),c=cajaLata(CIERRA);
    calce={alto:m.alto,acerca:TAPA.escala*c.k/H/m.unidad,x:(c.x+TAPA.x*c.k)/W,y:(c.y+TAPA.y*c.k)/H,corre:m.centro-.5};
  }
  function estadoAgua(t,x,y){
    const calma=reducido()?0:1,vivo=calma*tramo(s,11.9,12.3);
    if(!calce)calzar();
    const libre=AG.libre(s),pega=1-suave(tramo(s,PASE[1],12.16)),suyo=AG.alto(s)/calce.alto;
    const acerca=mezclar(mezclar(suyo,calce.acerca,pega),1,libre)*AG.zoom(s);
    const [ax,ay]=AG.ancla(s);
    const ancla=[mezclar(ax,calce.x,pega),mezclar(ay-calce.corre*suyo*(1-libre),calce.y,pega)];
    const cortes=api.forzar||(s>15.62?[AG.a(s),AG.b(s),AG.c(s)]:null);
    return {p:AG.p(s),frente:AG.frente(s),tapa:AG.tapa(s),sube:AG.sube(s),crece:AG.crece(s),fondo:AG.fondo(s),firma:AG.firma(s),grano:s>13.5,giro:AG.giro(s),
      acerca,ancla,barrido:AG.barrido(s),cortes,t:t*calma,x:x*vivo,y:y*vivo};
  }

  // Con movimiento reducido no hay recorrido continuo: cada escena muestra su cuadro de reposo.
  const REPOSO=[[-9,.7],[1,1.8],[2.4,3.1],[3.75,4.3],[4.8,5.6],[6.1,7.13],[7.25,7.93],[8.1,8.9],[9.18,10.05],[10.22,11],[11.4,12.7],[13,13.3],[13.8,15.2],[15.7,16.95],[17.5,18.2]];
  const quieto=v=>{let q=REPOSO[0][1];for(const [de,en] of REPOSO)if(v>=de)q=en;return q};

  // Sigue al scroll con inercia. Mientras la lata se pinta no pasa del ritmo de la película,
  // y todo lo demás la espera. Si el scroll ya quedó muy lejos, apura un poco para alcanzarlo.
  let previa=0;
  function avance(dt){
    const falta=meta-s,va=Math.sign(falta),largo=Math.abs(falta)*(1-Math.exp(-dt/.11));
    const entra=(PINTA[va>0?0:1]-s)*va,sale=(PINTA[va>0?1:0]-s)*va;
    if(sale<=0||largo<=entra)return va*largo;
    const apuro=1+2*tramo(Math.abs(falta),3.6,8);
    return va*Math.min(largo,Math.max(0,entra)+(PINTA[1]-PINTA[0])/DURA*dt*apuro);
  }
  // Devuelve qué escena 3D hace falta dibujar en este momento.
  function paso(dt,t){
    tinte=reducido()?tinteMeta:tinte+limitar(tinteMeta-tinte,-dt/1.5,dt/1.5);
    meta=leer();
    if(reducido())meta=quieto(meta);
    // Un salto de golpe es un enlace o la tecla Fin: ahí no hay nada que recorrer.
    if(!listo||Math.abs(meta-previa)>1.6||reducido()){s=meta;listo=true}
    else s+=avance(dt);
    previa=meta;
    if(Math.abs(meta-s)<2e-4)s=meta;
    ponerLienzo();pintarLata(t);ponerTextos();ponerDato();ponerCierre();ponerFotos();
    if(s<POSA[1]+.05)return jbl?'jbl':null;
    if(s>PASE[0]-.02)return agua?'agua':null;
    return null;
  }
  let sAgua=NaN,wAgua=0;
  function pintar3d(renderer,w,h,t,x,y){
    if(s<POSA[1]+.05){
      posarJBL(t,x,y);ponerRotulos();
      if(jbl.anillos.grupo.visible){renderer.getDrawingBufferSize(jbl.anillos.u.uPantalla.value);sombra(renderer)}
      renderer.render(jbl.scene,jbl.camera);
    }else{
      // En el cierre se dibuja la escena cuatro veces. En celular, solo cuando el scroll se mueve.
      const e=estadoAgua(t,x,y);
      if(angosto&&e.cortes&&e.cortes[2]>0&&s===sAgua&&w===wAgua)return;
      sAgua=s;wAgua=w;
      agua.pintar(renderer,W/H,e,H);
    }
  }

  // ---------- controles ----------
  $$('.colores button').forEach((b,i,l)=>b.addEventListener('click',()=>{
    tinteMeta=i;l.forEach((o,j)=>o.setAttribute('aria-pressed',String(j===i)));
    $('.colores p').textContent=b.getAttribute('aria-label');despertar();
  }));
  const api={
    forzar:null,raiz,escenario,lienzo,paso,pintar3d,medir,leer,
    get s(){return s},
    async cargarJBL(env,renderer){const j=await crearJBL(env,renderer,{movil:angosto});await renderer.compileAsync?.(j.scene,j.camera);jbl=j;prepararJBL();sucio=true},
    async cargarAgua(env,renderer){const a=await crearAgua(env,renderer);await a.resto;await a.preparar(renderer);agua=a;sucio=true},
    cargarCuadros:()=>secuencia.cargar(),
    cargarFinal:()=>secuencia.cargarExtra(),
    // Si el navegador pierde y recupera el contexto 3D, las dos escenas reciben la luz nueva.
    scene:{set environment(e){for(const x of [jbl,agua])if(x)x.scene.environment=e}},
    get tieneJBL(){return !!jbl},get tieneAgua(){return !!agua},get jbl(){return jbl},get agua(){return agua},secuencia,cuadro:()=>LA.cuadro(s),
    // Para probar: salta a un punto sin inercia.
    saltar(v){listo=false;scrollTo({top:scrollY+raiz.getBoundingClientRect().top-tope+aScroll(v)*H*PASO,behavior:'instant'})}
  };
  return api;
}
