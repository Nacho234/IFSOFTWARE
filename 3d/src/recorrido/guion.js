// Tiempo del recorrido, medido en pantallas de scroll.
export const limitar=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
export const tramo=(s,a,b)=>limitar((s-a)/(b-a));
export const suave=t=>t*t*t*(t*(6*t-15)+10);
export const mezclar=(a,b,t)=>a+(b-a)*t;
// Entra, se queda y sale.
export const ventana=(s,a,b,c,d)=>suave(tramo(s,a,b))*(1-suave(tramo(s,c,d)));

// pista([[s,valor],…]): valores o vectores. Suaviza entre claves y sostiene en los extremos.
export function pista(claves){
  const vector=Array.isArray(claves[0][1]);
  return s=>{
    let i=0;
    while(i<claves.length-1&&s>=claves[i+1][0])i++;
    const [a,va]=claves[i];
    if(i===claves.length-1||s<=a)return va;
    const [b,vb,forma=suave]=claves[i+1],t=forma((s-a)/(b-a));
    return vector?va.map((v,k)=>mezclar(v,vb[k],t)):mezclar(va,vb,t);
  };
}
export const lineal=t=>t;
export const acelera=t=>t*t;
export const frena=t=>1-(1-t)*(1-t);
// Pulso visual: 69 golpes por minuto, muy por debajo del límite de destellos.
// Sube en tres centésimas y se apaga de a poco.
export const LATIDO=1.15;
export const golpe=t=>{const f=(t*LATIDO)%1;return Math.min(1,f/.045)*Math.exp(-4.6*Math.max(0,f-.045))};
