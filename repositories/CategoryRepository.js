import pool from "../database/connection.js";

class CategoryRepository{
        async getcategorias() {
        const [rows] = await pool.query(`SELECT * FROM categorias`);
        return rows;
    }

    async getALLcategorias(id) {
        const [rows] = await pool.query(`SELECT 
  produtos.*,
  categorias.nome AS categoria_nome
FROM produtos
INNER JOIN categorias 
  ON produtos.categoria_id = categorias.id;
  WHERE id = ?`, [id]);
        return rows;
    }

    async updateStatus(id, status) {
        const [rows] = await pool.query(`UPDATE categorias SET status = ? WHERE id = ?`, [status, id]);
        return rows;
    }

    async creatCategorias(categorias) {
        const { nome, descricao } = categorias;
        const [result] = await pool.query(`INSERT INTO categorias(nome, descricao) VALUES (?,?)`, [nome, descricao]);
        return result.insertId;
    }

    async updateCategorias(id, categorias) {
        const { nome, descricao } = categorias;
        const [result] = await pool.query(`UPDATE categorias SET nome = ?, descricao = ? WHERE id = ?`, [nome, descricao, id]);
        return result;
    }

    async delCategory(id) {
        const [result] = await pool.query(`DELETE FROM categorias WHERE id = ?`, [id]);
        return result;
    }
}
export default new CategoryRepository();
