const mongoose = require("mongoose");

const usuarioSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true
    },
    password: {
      type: String,
      required: true
    },
    fotoPerfil: {
      type: String,
      default: "avatar1"
    },
    biografia: {
      type: String,
      default: ""
    },
    privacidad: {
      type: String,
      enum: ["publico", "solo_amigos", "privado"],
      default: "publico"
    },
    estadoConexion: {
      type: String,
      enum: ["conectado", "desconectado"],
      default: "desconectado"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Usuario", usuarioSchema);