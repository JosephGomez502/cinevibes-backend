const express = require("express");
const router = express.Router();

const protegerRuta = require("../middleware/authMiddleware");

const {
  crearReaccion,
  obtenerReacciones
} = require("../controllers/reaccionController");

router.post("/", protegerRuta, crearReaccion);
router.get("/:tipo/:referenciaId", obtenerReacciones);

module.exports = router;