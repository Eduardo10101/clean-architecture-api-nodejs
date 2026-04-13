import express from 'express';
import ProdutosRouter from "./routes/product.routes.js";
import CategoriasRouter from './routes/category.routes.js'
import cors from 'cors';
import errorHandler from './middlewares/errorHandler.js';

const app = express();

app.use(cors())
app.use(express.json())

app.use("/produtos", ProdutosRouter)
app.use("/categorias", CategoriasRouter)

app.use(errorHandler);
export default app;