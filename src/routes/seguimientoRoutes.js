const express = require("express");
const router = express.Router();

const protegerRuta = require("../middleware/authMiddleware");

const {
  seguirUsuario,
  dejarDeSeguirUsuario,
  obtenerSeguidores,
  obtenerSeguidos
} = require("../controllers/seguimientoController");

router.post("/seguir", protegerRuta, seguirUsuario);
router.delete("/dejar-seguir", protegerRuta, dejarDeSeguirUsuario);

router.get("/seguidores/:usuarioId", obtenerSeguidores);
router.get("/seguidos/:usuarioId", obtenerSeguidos);

module.exports = router;