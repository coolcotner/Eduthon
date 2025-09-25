const express = require("express");
const app = express();
const http = require("http").createServer(app);
const { Server } = require("socket.io");
const io = new Server(http);

let messages = [];

// Serve static files
app.use(express.static("public"));

// Main homepage
app.get("/", (_req, res) => {
  res.sendFile(__dirname + "/public/html.html");
});

// Optional chat page 
app.get("/chat", (_req, res) => {
  res.sendFile(__dirname + "/public/chat.html");
});

// Socket.io connection
io.on("connection", (socket) => {
  // Send old messages
  socket.emit("loadMessages", messages);

  // Handle user joining
  socket.on("join", (username) => {
    console.log(username + " joined");

    const systemMsg = { user: "System", text: username + " has joined the chat.", system: true };
    messages.push(systemMsg);
    io.emit("chat message", systemMsg);
  });

  // Handle new messages
  socket.on("chat message", (msg) => {
    messages.push(msg);
    io.emit("chat message", msg);
  });
});

//  dynamic port for deployment
const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
