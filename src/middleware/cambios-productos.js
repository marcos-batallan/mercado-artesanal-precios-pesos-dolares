function validarCambioProducto(req, res, next) {
  const cuerpo = req.body;
  const rechazar = () =>
    res.status(400).json({ error: "Revisá los campos de la actualización." });
  if (!cuerpo || typeof cuerpo !== "object" || Array.isArray(cuerpo)) {
    return rechazar();
  }
  const esPut = req.method === "PUT";
  const completos = [
    "nombre",
    "categoria",
    "precio",
    "descripcion",
    "disponible",
  ];
  const permitidos = esPut ? completos : ["precio", "disponible"];
  const claves = Object.keys(cuerpo);
  if (
    claves.length === 0 ||
    claves.some((clave) => !permitidos.includes(clave)) ||
    (esPut && completos.some((campo) => !Object.hasOwn(cuerpo, campo)))
  )
    return rechazar();
  const datos = {};
  for (const campo of claves) {
    const valor = cuerpo[campo];
    if (campo === "precio") {
      const tipoValido =
        typeof valor === "number" ||
        (typeof valor === "string" && valor.trim() !== "");
      const numero = tipoValido ? Number(valor) : NaN;
      if (!Number.isFinite(numero) || numero < 1) return rechazar();
      datos[campo] = numero;
    } else if (campo === "disponible") {
      if (typeof valor !== "boolean") return rechazar();
      datos[campo] = valor;
    } else {
      if (typeof valor !== "string" || !valor.trim()) return rechazar();
      datos[campo] = valor.trim();
    }
  }
  req.cambiosValidos = datos;
  next();
}
module.exports = { validarCambioProducto };
