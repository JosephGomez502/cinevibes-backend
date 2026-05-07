const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema(
  {
    participantes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Usuario",
        required: true
      }
    ],
    ultimoMensaje: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

chatSchema.index({ participantes: 1 });
chatSchema.index({ updatedAt: -1 });

module.exports = mongoose.model("Chat", chatSchema);