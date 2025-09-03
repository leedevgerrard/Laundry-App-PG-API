import express from 'express';

import clothesRoutes from './routes/clothesRoutes.js';
import authRoutes from './routes/authRoutes.js';

const port = process.env.PORT || 5001;

const app = express();

// middlewares
app.use(express.json());

// routes
app.use('/', clothesRoutes);
app.use('/auth', authRoutes);

app.listen(port, () => {
  console.log(`Server is listening at PORT: ${port}`);
})