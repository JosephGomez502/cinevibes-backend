const Usuario = require("../models/Usuario");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const generarToken = (id) => {
  return jwt.sign({ id }, "clave_secreta_cinevibes", {
    expiresIn: "7d"
  });
};

const registrarUsuario = async (req, res) => {
  try {
    const {
      nombre,
      email,
      password,
      biografia,
      privacidad,
      fotoPerfil
    } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({
        mensaje: "Nombre, email y contraseña son obligatorios"
      });
    }

    const usuarioExiste = await Usuario.findOne({ email });

    if (usuarioExiste) {
      return res.status(400).json({
        mensaje: "El email ya está registrado"
      });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordEncriptado = await bcrypt.hash(password, salt);

    const usuario = await Usuario.create({
      nombre,
      email,
      password: passwordEncriptado,
      fotoPerfil: fotoPerfil || "avatar1",
      biografia,
      privacidad
    });

    res.status(201).json({
      mensaje: "Usuario registrado correctamente",
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
        fotoPerfil: usuario.fotoPerfil,
        biografia: usuario.biografia,
        privacidad: usuario.privacidad,
        estadoConexion: usuario.estadoConexion
      },
      token: generarToken(usuario._id)
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al registrar usuario",
      error: error.message
    });
  }
};

const loginUsuario = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        mensaje: "Email y contraseña son obligatorios"
      });
    }

    const usuario = await Usuario.findOne({ email });

    if (!usuario) {
      return res.status(404).json({
        mensaje: "Usuario no encontrado"
      });
    }

    const passwordCorrecto = await bcrypt.compare(password, usuario.password);

    if (!passwordCorrecto) {
      return res.status(401).json({
        mensaje: "Contraseña incorrecta"
      });
    }

    usuario.estadoConexion = "conectado";
    await usuario.save();

    res.json({
      mensaje: "Login correcto",
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
        fotoPerfil: usuario.fotoPerfil || "avatar1",
        biografia: usuario.biografia,
        privacidad: usuario.privacidad,
        estadoConexion: usuario.estadoConexion
      },
      token: generarToken(usuario._id)
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al iniciar sesión",
      error: error.message
    });
  }
};

module.exports = {
  registrarUsuario,
  loginUsuario
};