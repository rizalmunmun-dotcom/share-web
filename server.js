const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

io.on("connection", (socket) => {
  socket.on("room:join", (rawCode, callback) => {
    const code = String(rawCode || "").trim().toUpperCase();

    if (!/^[A-Z0-9]{6,12}$/.test(code)) {
      callback?.({
        ok: false,
        error: "Kode harus 6–12 huruf atau angka."
      });
      return;
    }

    if (socket.data.room) {
      socket.leave(socket.data.room);
    }

    socket.data.room = code;
    socket.join(code);

    callback?.({ ok: true });
    socket.to(code).emit("peer:online");
  });

  socket.on("text:send", (payload) => {
    const room = socket.data.room;

    if (!room || typeof payload?.text !== "string") return;
    if (payload.text.length > 20000) return;

    socket.to(room).emit("text:receive", {
      text: payload.text
    });
  });

  socket.on("file:start", (payload) => {
    if (socket.data.room) {
      socket.to(socket.data.room).emit("file:start", payload);
    }
  });

  socket.on("file:chunk", (payload, callback) => {
    const room = socket.data.room;

    if (!room) {
      callback?.({ ok: false });
      return;
    }

    socket.to(room).emit("file:chunk", payload);
    callback?.({ ok: true });
  });

  socket.on("file:end", (payload) => {
    if (socket.data.room) {
      socket.to(socket.data.room).emit("file:end", payload);
    }
  });

  socket.on("disconnect", () => {
    if (socket.data.room) {
      socket.to(socket.data.room).emit("peer:offline");
    }
  });
});

const port = process.env.PORT || 3000;

server.listen(port, "0.0.0.0", () => {
  console.log(`Web berjalan di port ${port}`);
});
