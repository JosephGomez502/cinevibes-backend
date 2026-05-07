const express = require("express");
const router = express.Router();

const protegerRuta = require("../middleware/authMiddleware");

const {
  obtenerMisNotificaciones,
  marcarNotificacionLeida
} = require("../controllers/notificacionController");

router.get("/", protegerRuta, obtenerMisNotificaciones);
router.put("/:id/leida", protegerRuta, marcarNotificacionLeida);

module.exports = router;