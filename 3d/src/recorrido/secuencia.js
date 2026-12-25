// Cuadros de la lata, recortados con transparencia. Se bajan en paquetes:
// primero uno de cada ocho, así la historia completa ya se puede recorrer.
export class Secuencia{
  constructor({carpeta,paquetes,extra=[],mapa,ventana=8,alCambiar}){
    Object.assign(this,{carpeta,paquetes,extra,mapa,ventana,alCambiar});
    this.total=mapa.length;this.blobs=new Array(this.total);this.listos=new Map();this.pedidos=new Set();this.i=0;
  }
  cargar(){return this.cargando??=this.bajar(this.paquetes)}
  cargarExtra(){return this.cargandoExtra??=this.bajar(this.extra)}
  bajar(paquetes,paralelo=2){
    const cola=[...paquetes];
    const obrero=async()=>{while(cola.length){const nombre=cola.shift();
      for(let intento=0;intento<2;intento++)try{const r=await fetch(this.carpeta+nombre+'.bin');if(!r.ok)throw Error(r.status);this.leer(await r.arrayBuffer());break;}
      catch(e){if(intento)console.warn('Secuencia de la lata',nombre,e)}
      this.alCambiar?.();}};
    return Promise.all(Array.from({length:paralelo},obrero));
  }
  leer(datos){const v=new DataView(datos);for(let n=0;n<datos.byteLength;){const i=v.getUint16(n,true),largo=v.getUint32(n+2,true);
    this.blobs[i]=new Blob([new Uint8Array(datos,n+6,largo)],{type:'image/webp'});n+=6+largo;}}
  posicion(cuadro){const m=this.mapa;if(cuadro<=m[0])return 0;if(cuadro>=m[m.length-1])return m.length-1;
    let a=0,b=m.length-1;while(b-a>1){const c=(a+b)>>1;if(m[c]<=cuadro)a=c;else b=c}return a+(cuadro-m[a])/(m[b]-m[a]);}
  cercano(hay,i){for(let d=0;d<this.total;d++){if(i-d>=0&&hay(i-d))return i-d;if(i+d<this.total&&hay(i+d))return i+d}return -1}
  pedir(i){if(i<0||!this.blobs[i]||this.listos.has(i)||this.pedidos.has(i)||this.pedidos.size>=4)return;this.pedidos.add(i);
    createImageBitmap(this.blobs[i]).then(b=>{this.pedidos.delete(i);if(!this.activa||Math.abs(i-this.i)>this.ventana*2)return b.close();this.listos.set(i,b);this.alCambiar?.()},()=>{this.pedidos.delete(i);this.blobs[i]=null});}
  en(posicion){this.activa=true;const i=this.i=Math.round(posicion);this.pedir(this.cercano(k=>this.blobs[k],i));
    for(let d=0;d<=this.ventana;d++){this.pedir(i+d);this.pedir(i-d)}
    for(const [k,b] of this.listos)if(Math.abs(k-i)>this.ventana*2&&this.listos.size>3){b.close();this.listos.delete(k)}
    const k=this.cercano(j=>this.listos.has(j),i);return k<0?null:{imagen:this.listos.get(k),i:k};}
  soltar(){if(!this.activa)return;this.activa=false;for(const b of this.listos.values())b.close();this.listos.clear()}
}
