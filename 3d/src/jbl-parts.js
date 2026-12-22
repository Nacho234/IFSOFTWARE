// El paquete web, el cálculo de sombras y el visor deben conservar las mismas piezas.
export const isExterior = name =>
  !/^(diafragma|bobina|iman|placa|plaquita|bateria|espuma|bafle|tornillos)(_|$)/.test(name);
