require("dotenv").config();

const express = require("express");
const cors = require("cors");
const conectarDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const publicacionRoutes = require("./routes/publicacionRoutes");
const comentarioRoutes = require("./routes/comentarioRoutes");
const reaccionRoutes = require("./routes/reaccionRoutes");
const seguimientoRoutes = require("./routes/seguimientoRoutes");
const notificacionRoutes = require("./routes/notificacionRoutes");
const chatRoutes = require("./routes/chatRoutes");
const usuarioRoutes = require("./routes/usuarioRoutes");

const app = express();

conectarDB();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API CineVibes funcionando");
});

app.use("/api/auth", authRoutes);
app.use("/api/publicaciones", publicacionRoutes);
app.use("/api/comentarios", comentarioRoutes);
app.use("/api/reacciones", reaccionRoutes);
app.use("/api/seguimientos", seguimientoRoutes);
app.use("/api/notificaciones", notificacionRoutes);
app.use("/api/chats", chatRoutes);
app.use("/api/usuarios", usuarioRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});