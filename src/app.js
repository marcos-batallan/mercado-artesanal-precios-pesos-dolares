const helmet = require("helmet");
const { protegerFormularios } = require("./middleware/csrf");
const express = require("express");
const expressLayouts = require("express-ejs-layouts");
const morgan = require("morgan");
const path = require("node:path");
const {
  crearIdentificadorSolicitud,
  medirDuracion,
} = require("./middleware/solicitudes");
const { crearManejadorErrores } = require("./middleware/errores");
const { crearControladorProductos } = require("./controladores/productos");
const { crearRouterProductos } = require("./rutas/productos");
const { crearRouterProductosApi } = require("./rutas/productos-api");
const { crearRouterAuth, crearRouterAuthApi } = require("./rutas/auth");
const { crearSesion, compartirUsuario } = require("./config/sesion");

function crearApp({ servicioProductos, formatoRegistro }) {
  const app = express();
  app.locals.usuario = null;
  app.locals.csrfToken = "";
  const controlador = crearControladorProductos(servicioProductos);
  app.set("view engine", "ejs");
  app.set("views", path.join(__dirname, "..", "views"));
  app.set("layout", "layouts/main");
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          "upgrade-insecure-requests":
            process.env.NODE_ENV === "production" ? [] : null,
        },
      },
      strictTransportSecurity: process.env.NODE_ENV === "production",
    }),
  );
  app.use(morgan(formatoRegistro));
  app.use(crearIdentificadorSolicitud());
  app.use(medirDuracion);
  app.use(expressLayouts);
  app.use(express.static(path.join(__dirname, "..", "public")));
  app.use(express.urlencoded({ extended: false }));
  app.use(express.json());
  app.use(crearSesion());
  app.use(compartirUsuario);
  app.use(protegerFormularios);
  app.use("/auth", crearRouterAuth());
  app.use("/api/auth", crearRouterAuthApi());
  app.get("/", (req, res) => {
    res.render("inicio", { titulo: "Mercado artesanal" });
  });
  app.use("/api/productos", crearRouterProductosApi(controlador));
  app.use("/productos", crearRouterProductos(controlador));
  app.use((req, res) => {
    if (req.path.startsWith("/api/")) {
      return res.status(404).json({ error: "Ruta no encontrada." });
    }
    res.status(404).render("no-encontrado", {
      titulo: "Página no encontrada",
      mensaje: "La dirección solicitada no existe.",
    });
  });
  app.use(
    crearManejadorErrores({
      vistaFormulario: "productos/nuevo",
      tituloFormulario: "Nuevo producto",
    }),
  );
  return app;
}
module.exports = { crearApp };
