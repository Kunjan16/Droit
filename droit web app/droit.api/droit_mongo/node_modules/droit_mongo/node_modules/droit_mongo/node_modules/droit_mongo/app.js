import dotenv from 'dotenv';
import cors from 'cors';
import express from 'express';
import mongoose from 'mongoose';
import { adminJsRouter } from './routers/adminjsRouter.js'; // Import the AdminJS router
import healthFormRoutes from './routers/healthFormRouter.js';
import otpRouter from './routers/otpRouter.js';
import userRouter from './routers/userRouter.js';
import userDetailRouter from './routers/userDetailRouter.js';
import userQueryRouter from './routers/userQueryRouter.js';
import authRouter from './routers/authRouter.js';
import homeDataRouter from './routers/webDataRouter/homeDataRouter.js';
import faqRouter from './routers/webDataRouter/faqRouter.js';
import reviewRouter from './routers/webDataRouter/reviewRouter.js';
import nurseRouter from './routers/webDataRouter/nurseRouter.js';
import docRouter from './routers/webDataRouter/doctorRouter.js';
import specializationRouter from './routers/webDataRouter/specializationRouter.js';
import companyRouter from './routers/webDataRouter/companyRouter.js';
import footerRouter from './routers/webDataRouter/footerRouter.js';
import allDataRouter from './routers/webDataRouter/completeDataRouter.js';
import testimonialRouter from './routers/webDataRouter/testamonailRouter.js';
import blogRouter from './routers/webDataRouter/blogsRouter.js';
import articleRouter from './routers/webDataRouter/articleRouter.js';
import newsRouter from './routers/webDataRouter/newsRouter.js';
import menuRouter from './routers/webDataRouter/menuRouter.js';
import adminjsRouter from './routers/adminjsRouter.js';
// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
const dbURI = process.env.DB_URI;

if (!dbURI) {
  console.error('DB_URI environment variable is not defined');
  process.exit(1); // Exit the process if the DB_URI is not set
}

mongoose.connect(dbURI, { 
  useNewUrlParser: true, 
  useUnifiedTopology: true 
})
  .then(() => console.log('Connected to MongoDB Atlas'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Routes
app.use('/admin', adminjsRouter); // AdminJS Router
app.use('/api', healthFormRoutes);
app.use('/api', otpRouter);
app.use('/api', userRouter);
app.use('/api', userDetailRouter);
app.use('/api', userQueryRouter);
app.use('/api', authRouter);
app.use('/api', homeDataRouter);
app.use('/api', faqRouter);
app.use('/api', reviewRouter);
app.use('/api', nurseRouter);
app.use('/api', docRouter);
app.use('/api', specializationRouter);
app.use('/api', companyRouter);
app.use('/api', footerRouter);
app.use('/api', allDataRouter);
app.use('/api', testimonialRouter);
app.use('/api', blogRouter);
app.use('/api', articleRouter);
app.use('/api', newsRouter);
app.use('/api', menuRouter);

// Home Route
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
