const mongoose = require("mongoose");

const mensajeSchema = new mongoose.Schema(
  {
    chatId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chat",
      required: true
    },
    emisorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true
    },
    contenido: {
      type: String,
      required: true,
      trim: true
    },
    leidoPor: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Usuario"
      }
    ]
  },
  {
    timestamps: true
  }
);

mensajeSchema.index({ chatId: 1 });
mensajeSchema.index({ emisorId: 1 });
mensajeSchema.index({ createdAt: 1 });

module.exports = mongoose.model("Mensaje", mensajeSchema);