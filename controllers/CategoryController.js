import CategoryService from '../services/CategoryService.js';

class CategoryController{
    async listar(req, res) {
    try {
        const listando = await CategoryService.listar();
        return res.json(listando);
    } catch (error) {
        return res.status(500).json({ Erro: 'Erro ao listar' });
    }
}

async listar_id_categorias(req, res) {
    try {
        const { id } = req.params;
        const listando = await CategoryService.listar(id);
        return res.json(listando);
    } catch (error) {
        return res.status(500).json({ Erro: 'Erro ao listar' });
    }
}

async criar(req, res) {
    try {
        const dados = req.body;
        await CategoryService.creatCategory(dados);
        res.status(201).json({ Mensagem: 'categoria cadastrado' });
    } catch (error) {
        return res.status(500).json({ Erro: 'Erro ao criar categoria' });
    }
}

async atualizar(req, res) {
    try {
        const { id } = req.params;
        const dados = req.body;
        const resultado = await CategoryService.updateCategory(id, dados);
        
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ Erro: 'Categoria não encontrada' });
        }
        
        res.status(200).json('categoria atualizada');
    } catch (error) {
        return res.status(500).json({ Erro: 'Erro ao atualizar categoria' });
    }
}

async deletarCategoria(req, res) {
    try {
        const { id } = req.params;
        console.log(id)
        await CategoryService.deleteCategory(id);
        res.status(200).json({ Mensagem: 'Categoria deletada' });
    } catch (error) {
        return res.status(500).json({ Erro: 'Erro ao deletar' });
    }
}
}



export default new CategoryController();