import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {MeshoptDecoder} from '../../media/jbl/meshopt.js';
import {prepareJBL} from '../jbl-materials.js';
import {isExterior} from '../jbl-parts.js';
import {restingFit,keyDirection} from '../jbl-fit.js';
import {acabados} from './jbl-acabados.js';
import {crearParlante} from './parlante.js';
import {vestirInterior} from './interior.js';
import {crearAnillos} from './anillos.js';
import {crearMoneda} from './moneda.js';

const mm=.001;
const leer=async ruta=>{
  const r=await fetch(ruta);
  if(!r.ok)throw Error('No se pudo cargar '+ruta);
  return r.arrayBuffer();
};
const abrir=async bytes=>(await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(bytes,'')).scene;

export async function crearJBL(env,renderer,{movil=false}={}){
  const control={tinte:{value:0},deriva:{value:0},estudio:{value:1},contorno:{value:0},rebote:{value:0},interior:{value:1},golpe:{value:0},apaga:{value:0},ondas:{value:new T.Vector4(0,0,-.13,0)},molde:{value:null}};
  const completo=await abrir(await leer('media/jbl/jbl_tune720bt.bin'));
  const adentro=new T.Group();
  for(const pieza of [...completo.children])if(!isExterior(pieza.name))adentro.add(pieza);
  // La membrana, la bobina y el imán del modelo son muy simples para un primer plano.
  for(const pieza of [...adentro.children])if(/^(diafragma|bobina|iman)_/.test(pieza.name))adentro.remove(pieza);
  const parlante=crearParlante(control,{movil});
  const modelo=await prepareJBL(Promise.resolve(completo));
  restingFit(modelo);
  adentro.add(...parlante);
  restingFit(adentro);
  acabados(modelo,control);
  await vestirInterior(adentro,modelo,control);
  // Del interior queda un solo lado: es el que se abre.
  for(const pieza of [...adentro.children])if(!pieza.name.endsWith('_D'))adentro.remove(pieza);

  const scene=new T.Scene(),raiz=new T.Group(),camera=new T.PerspectiveCamera(25,1,.01,6);
  scene.environment=env;
  raiz.rotation.order='ZXY';
  raiz.add(modelo,adentro);
  scene.add(raiz);

  const piezas={};
  for(const g of [modelo,adentro])for(const p of g.children){
    p.userData.base=p.position.clone();
    // Eje de la copa: x local, ya inclinado por el calce en reposo.
    p.userData.eje=new T.Vector3(1,0,0).applyQuaternion(p.quaternion);
    piezas[p.name]=p;
  }

  const key=new T.DirectionalLight(0xfff5ed,1.78),kicker=new T.DirectionalLight(0xe8f1ff,2.45),
    edge=new T.DirectionalLight(0xffb989,1.18),fill=new T.HemisphereLight(0xf8f8ff,0x705a49,.22);
  key.position.copy(keyDirection());key.target=raiz;raiz.add(key);
  kicker.position.set(2.8,2,-3.5);edge.position.set(-3,-1.7,-3.6);
  scene.add(kicker,edge,fill);
  const anillos=crearAnillos({movil}),moneda=crearMoneda();
  anillos.grupo.visible=false;scene.add(anillos.grupo,moneda.disco);
  return {scene,camera,raiz,modelo,adentro,piezas,control,anillos,moneda,luces:{key,kicker,edge,fill}};
}

// «ancho»: metros de escena que entran en el ancho de pantalla a la altura del foco.
export function encuadrar(cam,foco,ancho,[sx,sy],W,H){
  cam.aspect=W/H;
  const d=ancho/(2*Math.tan(T.MathUtils.degToRad(cam.fov/2))*cam.aspect);
  cam.position.set(foco.x,foco.y,foco.z+d);cam.rotation.set(0,0,0);
  cam.setViewOffset(W,H,(.5-sx)*W,(.5-sy)*H,W,H);
  cam.updateMatrixWorld(true);
}
