import ProductModel from "../models/ProductModel.js";
import ProductRepository from "../repositories/ProductRepository.js";
import CategoryModel from '../models/CategoryModel.js';
import { validarCamposObrigatorios, validarPreco, validarEstoque } from '../validators/product.validator.js';

class ProductService {
    async listar() {
        return await ProductRepository.getALL();
    }

    async listar_id(id){
        return await ProductRepository.getALLid(id)
    }

    async criarProduto(data) {
        validarCamposObrigatorios(data);
        validarPreco(data);
        validarEstoque(data);

        if (data.destaque) {
            const produtoDestaque = await ProductRepository.countDestaques();
            if (produtoDestaque >= 5) {
                throw new Error(`Já existem 5 produtos ou mais em destaque`);
            }
        }

        let categoria = await CategoryModel.getbyId(data.categoria_id);
        if (!categoria) throw new Error(`Categoria não existe`);
        if (categoria.status === 0) throw new Error(`Não é possível cadastrar produto em categoria desativada`);

        const produto = new ProductModel(data);
        return await ProductRepository.creatProduct(produto);
    }

    async atualizar(id, data) {
        if (!id) throw new Error("ID do Produto é obrigatório");

        const produtoAtual = await ProductRepository.getbyId(id);
        if (!produtoAtual) throw new Error(`Produto não encontrado`);

        const dadosMesclados = { ...produtoAtual, ...data };

        if (data.categoria_id) {
            const categoria = await CategoryModel.getbyId(data.categoria_id);
            if (!categoria || categoria.status === 0) throw new Error(`Categoria inválida`);
        }

        if (data.destaque && !produtoAtual.destaque) {
            const produtoDestaque = await ProductRepository.countDestaques();
            if (produtoDestaque >= 5) {
                throw new Error(`Já existem 5 produtos ou mais em destaque`);
            }
        }

        validarCamposObrigatorios(dadosMesclados);
        validarEstoque(dadosMesclados);
        validarPreco(dadosMesclados);

        const produto = new ProductModel(dadosMesclados);
        return await ProductRepository.update(id, produto);
    }

    async deletar(id) {
        if (!id) throw new Error('ID do Produto é obrigatório');
        return await ProductRepository.delUser(id);
    }
}

export default new ProductService();