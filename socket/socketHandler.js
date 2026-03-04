export const socketHandler = (io) => {
  io.on("connection", (socket) => {
    console.log("Connected to socket.io");

    // 1. create room for user
    socket.on("setup", (userData) => {
      socket.join(userData._id);
      console.log("User setup configured for: ", userData._id);
      socket.emit("connected");
    });

    // 2. join chat
    socket.on("join chat", (room) => {
      socket.join(room);
      console.log("User Joined Room: " + room);
    });

    // 3. new mssg
    socket.on("new message", (newMessageRecieved) => {
      var chat = newMessageRecieved.chat;

      if (!chat.users) return console.log("chat.users not defined");

      chat.users.forEach((user) => {
        if (user._id === newMessageRecieved.sender._id) return;
        socket.in(user._id).emit("message recieved", newMessageRecieved);
      });
    });

    // 4. typing indicator
    socket.on("typing", (room) => socket.in(room).emit("typing"));
    socket.on("stop typing", (room) => socket.in(room).emit("stop typing"));
  });
};