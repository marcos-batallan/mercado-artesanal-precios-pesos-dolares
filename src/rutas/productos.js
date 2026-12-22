const { exigirSesion } = require("../middleware/autenticacion");
const express = require("express");
const {
  prepararAreaProductos,
  validarProducto,
} = require("../middleware/productos");

function crearRouterProductos(controladorProductos) {
  const router = express.Router();
  router.get("/:id/autor", exigirSesion, controladorProductos.mostrarAutor);
  router.use(prepararAreaProductos);
  router.get("/", controladorProductos.listar);
  router.get("/nuevo", exigirSesion, controladorProductos.mostrarFormulario);
  router.get("/:id/editar", exigirSesion, controladorProductos.mostrarEdicion);
  router.post("/:id/editar", exigirSesion, controladorProductos.guardarEdicion);
  router.get("/:id", controladorProductos.mostrarDetalle);
  router.post("/", exigirSesion, validarProducto, controladorProductos.crear);
  router.get(
    "/:id/disponibilidad",
    exigirSesion,
    controladorProductos.mostrarCambioParcial,
  );
  router.post(
    "/:id/disponibilidad",
    exigirSesion,
    controladorProductos.guardarCambioParcial,
  );
  router.get(
    "/:id/eliminar",
    exigirSesion,
    controladorProductos.mostrarEliminacion,
  );
  router.post("/:id/eliminar", exigirSesion, controladorProductos.eliminarWeb);
  return router;
}
module.exports = { crearRouterProductos };
