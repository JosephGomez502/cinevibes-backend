const Usuario = require("../models/Usuario");

const obtenerUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.find()
      .select("-password")
      .sort({ nombre: 1 });

    res.json(usuarios);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al obtener usuarios",
      error: error.message
    });
  }
};

const obtenerMiPerfil = async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.usuario._id).select("-password");

    if (!usuario) {
      return res.status(404).json({
        mensaje: "Usuario no encontrado"
      });
    }

    res.json(usuario);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al obtener perfil",
      error: error.message
    });
  }
};

const conectarUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findByIdAndUpdate(
      req.usuario._id,
      { estadoConexion: "conectado" },
      { new: true }
    ).select("-password");

    res.json({
      mensaje: "Usuario conectado",
      usuario
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al conectar usuario",
      error: error.message
    });
  }
};

const desconectarUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findByIdAndUpdate(
      req.usuario._id,
      { estadoConexion: "desconectado" },
      { new: true }
    ).select("-password");

    res.json({
      mensaje: "Usuario desconectado",
      usuario
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al desconectar usuario",
      error: error.message
    });
  }
};

module.exports = {
  obtenerUsuarios,
  obtenerMiPerfil,
  conectarUsuario,
  desconectarUsuario
};