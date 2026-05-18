module.exports = (httpServer) => {
  const { Server } = require("socket.io");
  const io = new Server(httpServer);

  io.on("connection", (socket) => {
    socket.on("alert", ({ type, message }) => {
      const listaCookies = (socket.request.headers.cookie || "").split("; ");
      const cookieUsuario = listaCookies.find((c) => c.startsWith("username="));
      const emisor = cookieUsuario ? cookieUsuario.split("=")[1] : "Desconocido";

      io.emit("alert", {
        sender: emisor,
        type,
        message,
        time: new Date().toLocaleTimeString(),
      });
    });
  });
};
