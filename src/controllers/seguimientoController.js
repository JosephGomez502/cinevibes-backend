const Seguimiento = require("../models/Seguimiento");
const Usuario = require("../models/Usuario");
const Notificacion = require("../models/Notificacion");

const seguirUsuario = async (req, res) => {
  try {
    const { seguidoId } = req.body;

    if (!seguidoId) {
      return res.status(400).json({
        mensaje: "El ID del usuario a seguir es obligatorio"
      });
    }

    if (seguidoId === req.usuario._id.toString()) {
      return res.status(400).json({
        mensaje: "No puedes seguirte a ti mismo"
      });
    }

    const usuarioExiste = await Usuario.findById(seguidoId);

    if (!usuarioExiste) {
      return res.status(404).json({
        mensaje: "El usuario que intentas seguir no existe"
      });
    }

    const seguimientoExiste = await Seguimiento.findOne({
      seguidorId: req.usuario._id,
      seguidoId
    });

    if (seguimientoExiste) {
      return res.status(400).json({
        mensaje: "Ya sigues a este usuario"
      });
    }

    const seguimiento = await Seguimiento.create({
      seguidorId: req.usuario._id,
      seguidoId
    });

    await Notificacion.create({
      usuarioId: seguidoId,
      origenUsuarioId: req.usuario._id,
      tipo: "seguimiento",
      mensaje: `${req.usuario.nombre} comenzó a seguirte`
    });

    res.status(201).json({
      mensaje: "Usuario seguido correctamente",
      seguimiento
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al seguir usuario",
      error: error.message
    });
  }
};

const dejarDeSeguirUsuario = async (req, res) => {
  try {
    const { seguidoId } = req.body;

    const seguimiento = await Seguimiento.findOneAndDelete({
      seguidorId: req.usuario._id,
      seguidoId
    });

    if (!seguimiento) {
      return res.status(404).json({
        mensaje: "No sigues a este usuario"
      });
    }

    res.json({
      mensaje: "Dejaste de seguir al usuario correctamente"
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al dejar de seguir",
      error: error.message
    });
  }
};

const obtenerSeguidores = async (req, res) => {
  try {
    const { usuarioId } = req.params;

    const seguidores = await Seguimiento.find({ seguidoId: usuarioId })
      .populate("seguidorId", "nombre email fotoPerfil")
      .sort({ createdAt: -1 });

    res.json(seguidores);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al obtener seguidores",
      error: error.message
    });
  }
};

const obtenerSeguidos = async (req, res) => {
  try {
    const { usuarioId } = req.params;

    const seguidos = await Seguimiento.find({ seguidorId: usuarioId })
      .populate("seguidoId", "nombre email fotoPerfil")
      .sort({ createdAt: -1 });

    res.json(seguidos);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al obtener seguidos",
      error: error.message
    });
  }
};

module.exports = {
  seguirUsuario,
  dejarDeSeguirUsuario,
  obtenerSeguidores,
  obtenerSeguidos
};