function consultaInvalida() {
  const error = new Error("Consulta inválida");
  error.codigo = "CONSULTA_INVALIDA";
  throw error;
}
function enteroConsulta(valor, defecto, maximo) {
  if (valor === undefined) return defecto;
  if (typeof valor !== "string" || !/^[1-9]\d*$/.test(valor)) {
    consultaInvalida();
  }
  const numero = Number(valor);
  if (!Number.isSafeInteger(numero) || numero > maximo) consultaInvalida();
  return numero;
}
function prepararListado(query, campoFiltro, ordenes, ordenDefecto) {
  const permitidos = [campoFiltro, "pagina", "limite", "orden"];
  if (Object.keys(query).some((clave) => !permitidos.includes(clave))) {
    consultaInvalida();
  }
  const filtro = {};
  if (query[campoFiltro] !== undefined) {
    const valor = query[campoFiltro];
    if (typeof valor !== "string" || !valor.trim()) consultaInvalida();
    filtro[campoFiltro] = valor.trim();
  }
  const pagina = enteroConsulta(query.pagina, 1, 1000);
  const limite = enteroConsulta(query.limite, 5, 20);
  const nombreOrden = query.orden === undefined ? ordenDefecto : query.orden;
  if (typeof nombreOrden !== "string" || !Object.hasOwn(ordenes, nombreOrden)) {
    consultaInvalida();
  }
  return {
    filtro,
    pagina,
    limite,
    salto: (pagina - 1) * limite,
    orden: ordenes[nombreOrden],
  };
}
module.exports = { prepararListado };
