const { exigirSesion } = require("../middleware/autenticacion");
const express = require("express");
const { validarProducto } = require("../middleware/productos");
const { validarCambioProducto } = require("../middleware/cambios-productos");

function crearRouterProductosApi(controlador) {
  const router = express.Router();
  router.get("/:id/autor", exigirSesion, controlador.autorApi);
  router.get("/", controlador.listarApi);
  router.get("/consulta", controlador.consultarApi);
  router.get("/:id", controlador.obtenerApi);
  router.post("/", exigirSesion, validarProducto, controlador.crearApi);
  router.delete("/:id", exigirSesion, controlador.eliminarApi);
  router.put(
    "/:id",
    exigirSesion,
    validarProducto,
    validarCambioProducto,
    controlador.reemplazarApi,
  );
  router.patch(
    "/:id",
    exigirSesion,
    validarCambioProducto,
    controlador.actualizarApi,
  );
  return router;
}
module.exports = { crearRouterProductosApi };
