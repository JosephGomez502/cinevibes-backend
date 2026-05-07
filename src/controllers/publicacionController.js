const Publicacion = require("../models/Publicacion");
const Notificacion = require("../models/Notificacion");

const crearPublicacion = async (req, res) => {
  try {
    const {
      pelicula,
      contenido,
      calificacion,
      imagenes,
      videos,
      hashtags,
      menciones,
      privacidad
    } = req.body;

    if (!pelicula || !contenido || !calificacion) {
      return res.status(400).json({
        mensaje: "Película, contenido y calificación son obligatorios"
      });
    }

    const publicacion = await Publicacion.create({
      usuarioId: req.usuario._id,
      pelicula,
      contenido,
      calificacion,
      imagenes,
      videos,
      hashtags,
      menciones,
      privacidad
    });

    if (menciones && menciones.length > 0) {
  for (const usuarioMencionado of menciones) {
    if (usuarioMencionado.toString() !== req.usuario._id.toString()) {
      await Notificacion.create({
        usuarioId: usuarioMencionado,
        origenUsuarioId: req.usuario._id,
        tipo: "mencion",
        mensaje: `${req.usuario.nombre} te mencionó en una publicación`
      });
    }
  }
}

    res.status(201).json({
      mensaje: "Publicación creada correctamente",
      publicacion
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al crear publicación",
      error: error.message
    });
  }
};

const obtenerPublicaciones = async (req, res) => {
  try {
    const publicaciones = await Publicacion.find()
      .populate("usuarioId", "nombre email fotoPerfil")
      .sort({ createdAt: -1 });

    res.json(publicaciones);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al obtener publicaciones",
      error: error.message
    });
  }
};

const obtenerPublicacionesPorHashtag = async (req, res) => {
  try {
    const { tag } = req.params;

    const publicaciones = await Publicacion.find({
      hashtags: tag
    })
      .populate("usuarioId", "nombre email fotoPerfil")
      .sort({ createdAt: -1 });

    res.json(publicaciones);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al buscar por hashtag",
      error: error.message
    });
  }
};

module.exports = {
  crearPublicacion,
  obtenerPublicaciones,
  obtenerPublicacionesPorHashtag
};