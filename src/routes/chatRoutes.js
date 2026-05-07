const express = require("express");
const router = express.Router();

const protegerRuta = require("../middleware/authMiddleware");

const {
  crearOObtenerChat,
  obtenerMisChats,
  enviarMensaje,
  obtenerMensajesPorChat,
  marcarMensajesComoLeidos
} = require("../controllers/chatController");

router.post("/", protegerRuta, crearOObtenerChat);
router.get("/", protegerRuta, obtenerMisChats);

router.post("/mensajes", protegerRuta, enviarMensaje);
router.get("/:chatId/mensajes", protegerRuta, obtenerMensajesPorChat);
router.put("/:chatId/leidos", protegerRuta, marcarMensajesComoLeidos);

module.exports = router;