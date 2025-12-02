
export const eliminarProps = (obj, ...props) => {
  const objClon = { ...obj };
  props.forEach(prop => delete objClon[prop]);
  return objClon;
};

export const setearValorProp = (obj, prop, valor) => {
  const objClon = { ...obj };
  objClon[prop] = valor
  return objClon;
};

