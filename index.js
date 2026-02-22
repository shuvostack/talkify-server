import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import connectDB from './config/db.js';
import userRoutes from "./routes/userRoutes.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

// এনভায়রনমেন্ট কনফিগারেশন
dotenv.config();

// ডাটাবেস কানেক্ট করা
connectDB();

const app = express();

// মিডলওয়্যার সেটআপ
app.use(express.json()); // JSON বডি পার্স করার জন্য
app.use(cors()); // ক্রস অরিজিন এলাও করার জন্য
app.use(helmet()); // সিকিউরিটির জন্য হেডার সেট করে
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev')); // রিকোয়েস্ট লগ দেখার জন্য
}

// বেসিক রুট (সার্ভার চেক করার জন্য)
app.get('/', (req, res) => {
  res.send('Talkify API is running...');
});

app.use("/api/user", userRoutes);

app.use(notFound);
app.use(errorHandler);

// পোর্ট লিসেন করা
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});