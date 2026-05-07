const mongoose = require("mongoose");

const publicacionSchema = new mongoose.Schema(
  {
    usuarioId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true
    },
    pelicula: {
      type: String,
      required: true,
      trim: true
    },
    contenido: {
      type: String,
      required: true,
      trim: true
    },
    calificacion: {
      type: Number,
      min: 1,
      max: 5,
      required: true
    },
    imagenes: {
      type: [String],
      default: []
    },
    videos: {
      type: [String],
      default: []
    },
    hashtags: {
      type: [String],
      default: []
    },
    menciones: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Usuario"
      }
    ],
    privacidad: {
      type: String,
      enum: ["publico", "solo_amigos", "privado"],
      default: "publico"
    }
  },
  {
    timestamps: true
  }
);

publicacionSchema.index({ usuarioId: 1 });
publicacionSchema.index({ hashtags: 1 });
publicacionSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Publicacion", publicacionSchema);