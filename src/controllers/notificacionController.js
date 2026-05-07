const Notificacion = require("../models/Notificacion");

const obtenerMisNotificaciones = async (req, res) => {
  try {
    const notificaciones = await Notificacion.find({
      usuarioId: req.usuario._id
    })
      .populate("origenUsuarioId", "nombre email fotoPerfil")
      .sort({ createdAt: -1 });

    res.json(notificaciones);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al obtener notificaciones",
      error: error.message
    });
  }
};

const marcarNotificacionLeida = async (req, res) => {
  try {
    const { id } = req.params;

    const notificacion = await Notificacion.findOneAndUpdate(
      {
        _id: id,
        usuarioId: req.usuario._id
      },
      {
        leida: true
      },
      {
        new: true
      }
    );

    if (!notificacion) {
      return res.status(404).json({
        mensaje: "Notificación no encontrada"
      });
    }

    res.json({
      mensaje: "Notificación marcada como leída",
      notificacion
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al marcar notificación",
      error: error.message
    });
  }
};

module.exports = {
  obtenerMisNotificaciones,
  marcarNotificacionLeida
};