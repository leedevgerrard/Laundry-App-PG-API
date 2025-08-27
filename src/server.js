import express from 'express';
import clothesRoutes from './routes/clothesRoutes.js';

const port = process.env.PORT || 5001;

const app = express();

// middlewares
app.use(express.json());

// routes
app.use('/', clothesRoutes);

app.listen(port, () => {
  console.log(`Server is listening at PORT: ${port}`);
})