import express from 'express';
import CategoryController from "../controllers/CategoryController.js"

const router = express.Router();

router.get("/", CategoryController.listar)
router.get("/:id", CategoryController.listar_id_categorias)
router.put('/:id', CategoryController.atualizar)
router.post('/', CategoryController.criar)
router.delete('/:id', CategoryController.deletarCategoria)

export default router;