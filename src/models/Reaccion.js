const mongoose = require("mongoose");

const reaccionSchema = new mongoose.Schema(
  {
    usuarioId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true
    },
    tipo: {
      type: String,
      enum: ["publicacion", "comentario"],
      required: true
    },
    referenciaId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    },
    reaccion: {
      type: String,
      enum: ["like", "me_encanta", "recomendada"],
      default: "like"
    }
  },
  {
    timestamps: true
  }
);

reaccionSchema.index({ tipo: 1, referenciaId: 1 });
reaccionSchema.index({ usuarioId: 1 });
reaccionSchema.index(
  { usuarioId: 1, tipo: 1, referenciaId: 1 },
  { unique: true }
);

module.exports = mongoose.model("Reaccion", reaccionSchema);