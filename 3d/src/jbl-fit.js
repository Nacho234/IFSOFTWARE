import * as T from 'three';

export const openingPose=[-.049,.86,-.083];
export function keyDirection(){
  const rotation=new T.Quaternion().setFromEuler(new T.Euler(...openingPose,'ZXY'));
  return new T.Vector3(-4,6,3).normalize().applyQuaternion(rotation.invert());
}

export function exterior(model){
  // Keep the fabric and fittings, skip the hidden electronics and driver.
  for(const part of [...model.children]){
    if(/^(diafragma|bobina|iman|placa|plaquita|bateria|espuma|bafle|tornillos)(_|$)/.test(part.name))model.remove(part);
  }
}

// La base del terminal gira con la copa. Su lengüeta superior se inserta
// en la vincha, que se comprime en X sin inclinarse. Conservamos ambos
// encastres al interpolar entre las dos transformaciones en la zona flexible.
function fitTerminal(part,width){
  part.updateMatrix();
  const inverse=part.matrix.clone().invert();
  const geometry=part.geometry;
  const pos=geometry.attributes.position;
  // El desplazamiento puede superar el rango del atributo Int16 original.
  const adjusted=new T.Float32BufferAttribute(new Float32Array(pos.count*3),3);
  const vertex=new T.Vector3(),target=new T.Vector3();
  for(let i=0;i<pos.count;i++){
    vertex.fromBufferAttribute(pos,i);
    target.copy(vertex).multiply(part.scale);
    const weight=T.MathUtils.smootherstep(target.y,.061,.075);
    target.x*=width;
    vertex.lerp(target.applyMatrix4(inverse),weight);
    adjusted.setXYZ(i,vertex.x,vertex.y,vertex.z);
  }
  geometry.setAttribute('position',adjusted);
  geometry.deleteAttribute('normal');
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
}

// The GLB is spread to wearing width. Bring the cushions into their resting
// stance for the packshot, keeping each cup rigid below the band joints.
export function restingFit(model){
  const width=.82;
  for(const part of model.children){
    if(/^(vincha|acolchado|fleje)$/.test(part.name)){
      part.scale.x*=width;
    }else if(/_[DI]$/.test(part.name)){
      const side=part.name.endsWith('_D')?1:-1;
      const joint=new T.Vector3(.075*side,.077,0);
      part.rotation.z=-.157*side;
      part.position.copy(joint).applyQuaternion(part.quaternion).negate().add(joint);
      part.position.x+=joint.x*(width-1);
      if(part.name.startsWith('terminal_'))fitTerminal(part,width);
    }
  }
}
