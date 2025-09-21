import express from 'express';
import cookieParser from 'cookie-parser';

import { globalErrorHandler } from './middlewares/globalErrorHandler.js';

import clothesRoutes from './routes/clothesRoutes.js';
import authRoutes from './routes/authRoutes.js';

const PORT = process.env.PORT || 5001;

const app = express();

// middlewares
app.use(express.json());
app.use(cookieParser());

// routes
app.use('/', clothesRoutes);
app.use('/auth', authRoutes);

// global error handler middleware
app.use(globalErrorHandler);

app.listen(PORT, () => {
  console.log(`Server is listening at PORT: ${PORT}`);
})