import ProductService from "../services/ProductService.js";

class ProductController {
    async index(req, res, next) {
        try {
            const produtos = await ProductService.listar();
            return res.json(produtos);
        } catch (error) {
            next(error);
        }
    }

        async listarProdutosId(req, res, next){
        try {
        const { id } = req.params;
        const produtos = await ProductService.listar_id(id);
        return res.json(produtos);
        } catch (error) {
        console.error(error);
        }
    }
    async store(req, res, next) {
        try {
            await ProductService.criarProduto(req.body);
            res.status(201).json('Produto criado');
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const { id } = req.params;
            await ProductService.atualizar(id, req.body);
            res.status(200).json('Produto atualizado');
        } catch (error) {
            next(error);
        }
    }

    async destroy(req, res, next) {
        try {
            const { id } = req.params;
            await ProductService.deletar(id);
            res.status(200).json('Produto removido');
        } catch (error) {
            next(error);
        }
    }
}

export default new ProductController();