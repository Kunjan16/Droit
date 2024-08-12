require('dotenv').config();
const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
const healthFormRoutes = require('./routers/healthFormRouter');
const otpRouter = require('./routers/otpRouter');
const userRouter = require('./routers/userRouter');
const userDetailRouter = require('./routers/userDetailRouter');
const userQueryRouter = require('./routers/userQueryRouter');
const authRouter = require('./routers/authRouter');
const homeDataRouter = require('./routers/webDataRouter/homeDataRouter');
const faqRouter = require('./routers/webDataRouter/faqRouter');
const reviewRouter = require('./routers/webDataRouter/reviewRouter');
const nurseRouter = require('./routers/webDataRouter/nurseRouter');
const docRouter = require('./routers/webDataRouter/doctorRouter');
const specializationRouter = require('./routers/webDataRouter/specializationRouter');
const companyRouter = require('./routers/webDataRouter/companyRouter');
const footerRouter = require('./routers/webDataRouter/footerRouter');
const allDataRouter = require('./routers/webDataRouter/completeDataRouter');
const testimonialRouter = require('./routers/webDataRouter/testamonailRouter');
const blogRouter = require('./routers/webDataRouter/blogsRouter');
const articleRouter = require('./routers/webDataRouter/articleRouter');
const newsRouter = require('./routers/webDataRouter/newsRouter');
const menuRouter = require('./routers/webDataRouter/menuRouter');
const app = express();

// Middleware
app.use(cors());
app.use(express.json())

// Database Connection
const dbURI = process.env.DB_URI;
mongoose.connect(dbURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB Atlas'))
  .catch((err) => console.log('Error: ', err));

// Routes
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