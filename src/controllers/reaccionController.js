const Reaccion = require("../models/Reaccion");
const Publicacion = require("../models/Publicacion");
const Comentario = require("../models/Comentario");
const Notificacion = require("../models/Notificacion");

const crearReaccion = async (req, res) => {
  try {
    const { tipo, referenciaId, reaccion } = req.body;

    if (!tipo || !referenciaId) {
      return res.status(400).json({
        mensaje: "El tipo y la referencia son obligatorios"
      });
    }

    if (!["publicacion", "comentario"].includes(tipo)) {
      return res.status(400).json({
        mensaje: "El tipo debe ser publicacion o comentario"
      });
    }

    let usuarioDestino = null;

    if (tipo === "publicacion") {
      const publicacionExiste = await Publicacion.findById(referenciaId);

      if (!publicacionExiste) {
        return res.status(404).json({
          mensaje: "La publicación no existe"
        });
      }

      usuarioDestino = publicacionExiste.usuarioId;
    }

    if (tipo === "comentario") {
      const comentarioExiste = await Comentario.findById(referenciaId);

      if (!comentarioExiste) {
        return res.status(404).json({
          mensaje: "El comentario no existe"
        });
      }

      usuarioDestino = comentarioExiste.usuarioId;
    }

    const reaccionExistente = await Reaccion.findOne({
      usuarioId: req.usuario._id,
      tipo,
      referenciaId
    });

    if (reaccionExistente) {
      return res.status(400).json({
        mensaje: "El usuario ya reaccionó a este elemento"
      });
    }

    const nuevaReaccion = await Reaccion.create({
      usuarioId: req.usuario._id,
      tipo,
      referenciaId,
      reaccion: reaccion || "like"
    });

    if (
      usuarioDestino &&
      usuarioDestino.toString() !== req.usuario._id.toString()
    ) {
      await Notificacion.create({
        usuarioId: usuarioDestino,
        origenUsuarioId: req.usuario._id,
        tipo: "like",
        mensaje: `${req.usuario.nombre} reaccionó a tu ${tipo}`
      });
    }

    res.status(201).json({
      mensaje: "Reacción creada correctamente",
      reaccion: nuevaReaccion
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al crear reacción",
      error: error.message
    });
  }
};

const obtenerReacciones = async (req, res) => {
  try {
    const { tipo, referenciaId } = req.params;

    const reacciones = await Reaccion.find({ tipo, referenciaId })
      .populate("usuarioId", "nombre email fotoPerfil")
      .sort({ createdAt: -1 });

    res.json(reacciones);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al obtener reacciones",
      error: error.message
    });
  }
};

module.exports = {
  crearReaccion,
  obtenerReacciones
};