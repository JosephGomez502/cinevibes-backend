const Comentario = require("../models/Comentario");
const Publicacion = require("../models/Publicacion");
const Notificacion = require("../models/Notificacion");

const crearComentario = async (req, res) => {
  try {
    const { publicacionId, contenido } = req.body;

    if (!publicacionId || !contenido) {
      return res.status(400).json({
        mensaje: "La publicación y el contenido son obligatorios"
      });
    }

    const publicacionExiste = await Publicacion.findById(publicacionId);

    if (!publicacionExiste) {
      return res.status(404).json({
        mensaje: "La publicación no existe"
      });
    }

    const comentario = await Comentario.create({
      publicacionId,
      usuarioId: req.usuario._id,
      contenido
    });

    if (publicacionExiste.usuarioId.toString() !== req.usuario._id.toString()) {
      await Notificacion.create({
        usuarioId: publicacionExiste.usuarioId,
        origenUsuarioId: req.usuario._id,
        tipo: "comentario",
        mensaje: `${req.usuario.nombre} comentó tu publicación`
      });
    }

    res.status(201).json({
      mensaje: "Comentario creado correctamente",
      comentario
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al crear comentario",
      error: error.message
    });
  }
};

const obtenerComentariosPorPublicacion = async (req, res) => {
  try {
    const { publicacionId } = req.params;

    const comentarios = await Comentario.find({ publicacionId })
      .populate("usuarioId", "nombre email fotoPerfil")
      .sort({ createdAt: -1 });

    res.json(comentarios);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al obtener comentarios",
      error: error.message
    });
  }
};

const editarComentario = async (req, res) => {
  try {
    const { id } = req.params;
    const { contenido } = req.body;

    if (!contenido) {
      return res.status(400).json({
        mensaje: "El contenido es obligatorio"
      });
    }

    const comentario = await Comentario.findById(id);

    if (!comentario) {
      return res.status(404).json({
        mensaje: "Comentario no encontrado"
      });
    }

    if (comentario.usuarioId.toString() !== req.usuario._id.toString()) {
      return res.status(403).json({
        mensaje: "No tienes permiso para editar este comentario"
      });
    }

    comentario.contenido = contenido;
    await comentario.save();

    res.json({
      mensaje: "Comentario editado correctamente",
      comentario
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al editar comentario",
      error: error.message
    });
  }
};

const eliminarComentario = async (req, res) => {
  try {
    const { id } = req.params;

    const comentario = await Comentario.findById(id);

    if (!comentario) {
      return res.status(404).json({
        mensaje: "Comentario no encontrado"
      });
    }

    if (comentario.usuarioId.toString() !== req.usuario._id.toString()) {
      return res.status(403).json({
        mensaje: "No tienes permiso para eliminar este comentario"
      });
    }

    await Comentario.findByIdAndDelete(id);

    res.json({
      mensaje: "Comentario eliminado correctamente"
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al eliminar comentario",
      error: error.message
    });
  }
};

module.exports = {
  crearComentario,
  obtenerComentariosPorPublicacion,
  editarComentario,
  eliminarComentario
};