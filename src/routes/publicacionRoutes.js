const express = require("express");
const router = express.Router();

const protegerRuta = require("../middleware/authMiddleware");

const {
  crearPublicacion,
  obtenerPublicaciones,
  obtenerPublicacionesPorHashtag
} = require("../controllers/publicacionController");

router.post("/", protegerRuta, crearPublicacion);
router.get("/", obtenerPublicaciones);
router.get("/hashtag/:tag", obtenerPublicacionesPorHashtag);

module.exports = router;