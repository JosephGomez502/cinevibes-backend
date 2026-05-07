const express = require("express");
const router = express.Router();

const protegerRuta = require("../middleware/authMiddleware");

const {
  crearComentario,
  obtenerComentariosPorPublicacion,
  editarComentario,
  eliminarComentario
} = require("../controllers/comentarioController");

router.post("/", protegerRuta, crearComentario);
router.get("/:publicacionId", obtenerComentariosPorPublicacion);
router.put("/:id", protegerRuta, editarComentario);
router.delete("/:id", protegerRuta, eliminarComentario);

module.exports = router;