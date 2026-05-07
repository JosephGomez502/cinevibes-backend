const mongoose = require("mongoose");

const notificacionSchema = new mongoose.Schema(
  {
    usuarioId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true
    },
    origenUsuarioId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true
    },
    tipo: {
      type: String,
      enum: ["like", "comentario", "seguimiento", "mencion"],
      required: true
    },
    mensaje: {
      type: String,
      required: true
    },
    leida: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

notificacionSchema.index({ usuarioId: 1 });
notificacionSchema.index({ leida: 1 });
notificacionSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Notificacion", notificacionSchema);