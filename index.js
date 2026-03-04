import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import connectDB from './config/db.js';
import userRoutes from "./routes/userRoutes.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";
import chatRoutes from "./routes/chatRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import { Server } from "socket.io";
import { socketHandler } from './socket/socketHandler.js';

// Environment Config
dotenv.config();

// Database connection
connectDB();

const app = express();

// Middleware 
app.use(express.json()); 
app.use(cors()); 
app.use(helmet()); 
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev')); 
}


app.get('/', (req, res) => {
  res.send('Talkify API is running...');
});

app.use("/api/user", userRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/message", messageRoutes);

app.use(notFound);
app.use(errorHandler);


const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`)
});

// --------------Socket.io Initialization---------------

const io = new Server(server, {
  pingTimeout: 60000,
  cors: {
    origin: "http://localhost:3000",
  },
});

socketHandler(io);