const mongoose = require("mongoose");

const seguimientoSchema = new mongoose.Schema(
  {
    seguidorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true
    },
    seguidoId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true
    }
  },
  {
    timestamps: true
  }
);

seguimientoSchema.index({ seguidorId: 1 });
seguimientoSchema.index({ seguidoId: 1 });
seguimientoSchema.index(
  { seguidorId: 1, seguidoId: 1 },
  { unique: true }
);

module.exports = mongoose.model("Seguimiento", seguimientoSchema);