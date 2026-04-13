import CategoryModel from '../models/CategoryModel.js';
import ProductRepository from '../repositories/ProductRepository.js';
import CategoryRepository from '../repositories/CategoryRepository.js';
class CategoryService {
    async listar() {
        return await CategoryRepository.getcategorias()
    }

    async listar_id(id){
        return await CategoryRepository.getALLcategorias(id)
    }

    async creatCategory(data){
        const category = new CategoryModel(data)
        return await CategoryRepository.creatCategorias(category)
    }

    async updateCategory(id, data){
        return await CategoryRepository.updateCategorias(id, data)
    }

    async deleteCategory(id) {
        const totalProdutos = await ProductRepository.countByCategoria(id);

        if (totalProdutos > 0) {
            throw new Error(`Não é possivel deletar categoria com produtos vinculados`);
        }
        console.log(id)
        return await CategoryRepository.delCategory(id);
    }
}

export default new CategoryService();