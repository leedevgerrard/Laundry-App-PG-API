import express from 'express';

const port = process.env.PORT || 5001;

const app = express();

// middlewares
app.use(express.json());

app.listen(port, () => {
  console.log(`Server is listening at PORT: ${port}`);
})