const Chat = require("../models/Chat");
const Mensaje = require("../models/Mensaje");
const Usuario = require("../models/Usuario");

const crearOObtenerChat = async (req, res) => {
  try {
    const { usuarioId } = req.body;

    if (!usuarioId) {
      return res.status(400).json({
        mensaje: "El ID del usuario es obligatorio"
      });
    }

    if (usuarioId === req.usuario._id.toString()) {
      return res.status(400).json({
        mensaje: "No puedes crear un chat contigo mismo"
      });
    }

    const usuarioExiste = await Usuario.findById(usuarioId);

    if (!usuarioExiste) {
      return res.status(404).json({
        mensaje: "El usuario no existe"
      });
    }

    let chat = await Chat.findOne({
      participantes: {
        $all: [req.usuario._id, usuarioId],
        $size: 2
      }
    }).populate("participantes", "nombre email fotoPerfil estadoConexion");

    if (chat) {
      return res.json({
        mensaje: "Chat encontrado",
        chat
      });
    }

    chat = await Chat.create({
      participantes: [req.usuario._id, usuarioId]
    });

    chat = await chat.populate(
      "participantes",
      "nombre email fotoPerfil estadoConexion"
    );

    res.status(201).json({
      mensaje: "Chat creado correctamente",
      chat
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al crear u obtener chat",
      error: error.message
    });
  }
};

const obtenerMisChats = async (req, res) => {
  try {
    const chats = await Chat.find({
      participantes: req.usuario._id
    })
      .populate("participantes", "nombre email fotoPerfil estadoConexion")
      .sort({ updatedAt: -1 });

    res.json(chats);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al obtener chats",
      error: error.message
    });
  }
};

const enviarMensaje = async (req, res) => {
  try {
    const { chatId, contenido } = req.body;

    if (!chatId || !contenido) {
      return res.status(400).json({
        mensaje: "El chat y el contenido son obligatorios"
      });
    }

    const chat = await Chat.findById(chatId);

    if (!chat) {
      return res.status(404).json({
        mensaje: "El chat no existe"
      });
    }

    const perteneceAlChat = chat.participantes.some(
      (participante) => participante.toString() === req.usuario._id.toString()
    );

    if (!perteneceAlChat) {
      return res.status(403).json({
        mensaje: "No perteneces a este chat"
      });
    }

    const mensaje = await Mensaje.create({
      chatId,
      emisorId: req.usuario._id,
      contenido,
      leidoPor: [req.usuario._id]
    });

    chat.ultimoMensaje = contenido;
    await chat.save();

    const mensajeCompleto = await Mensaje.findById(mensaje._id).populate(
      "emisorId",
      "nombre email fotoPerfil"
    );

    res.status(201).json({
      mensaje: "Mensaje enviado correctamente",
      data: mensajeCompleto
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al enviar mensaje",
      error: error.message
    });
  }
};

const obtenerMensajesPorChat = async (req, res) => {
  try {
    const { chatId } = req.params;

    const chat = await Chat.findById(chatId);

    if (!chat) {
      return res.status(404).json({
        mensaje: "El chat no existe"
      });
    }

    const perteneceAlChat = chat.participantes.some(
      (participante) => participante.toString() === req.usuario._id.toString()
    );

    if (!perteneceAlChat) {
      return res.status(403).json({
        mensaje: "No perteneces a este chat"
      });
    }

    const mensajes = await Mensaje.find({ chatId })
      .populate("emisorId", "nombre email fotoPerfil")
      .populate("leidoPor", "nombre email")
      .sort({ createdAt: 1 });

    res.json(mensajes);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al obtener mensajes",
      error: error.message
    });
  }
};

const marcarMensajesComoLeidos = async (req, res) => {
  try {
    const { chatId } = req.params;

    const chat = await Chat.findById(chatId);

    if (!chat) {
      return res.status(404).json({
        mensaje: "El chat no existe"
      });
    }

    const perteneceAlChat = chat.participantes.some(
      (participante) => participante.toString() === req.usuario._id.toString()
    );

    if (!perteneceAlChat) {
      return res.status(403).json({
        mensaje: "No perteneces a este chat"
      });
    }

    await Mensaje.updateMany(
      {
        chatId,
        leidoPor: { $ne: req.usuario._id }
      },
      {
        $addToSet: { leidoPor: req.usuario._id }
      }
    );

    res.json({
      mensaje: "Mensajes marcados como leídos"
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al marcar mensajes como leídos",
      error: error.message
    });
  }
};

module.exports = {
  crearOObtenerChat,
  obtenerMisChats,
  enviarMensaje,
  obtenerMensajesPorChat,
  marcarMensajesComoLeidos
};