const express = require("express");
const router = express.Router();

const protegerRuta = require("../middleware/authMiddleware");

const {
  obtenerUsuarios,
  obtenerMiPerfil,
  conectarUsuario,
  desconectarUsuario
} = require("../controllers/usuarioController");

router.get("/", protegerRuta, obtenerUsuarios);
router.get("/perfil", protegerRuta, obtenerMiPerfil);
router.put("/conectar", protegerRuta, conectarUsuario);
router.put("/desconectar", protegerRuta, desconectarUsuario);

module.exports = router;