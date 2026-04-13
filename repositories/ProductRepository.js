import pool from "../database/connection.js";

class ProductRepository {
    async getALL() {
        const [rows] = await pool.query(`SELECT * FROM produtos`);
        return rows;
    }

    async getALLid(id){
  const [rows] = await pool.query(`SELECT produtos.*, categorias.nome AS categoria_nome FROM produtos INNER JOIN categorias ON produtos.categoria_id = categorias.id WHERE produtos.categoria_id = ?`, [id]);

  return rows;
}

    async countDestaques() {
        const [rows] = await pool.query(`SELECT COUNT(*) as total FROM produtos WHERE destaque = 1`);
        return rows[0].total;
    }

    async desativarPorCategoria(id) {
        await pool.query("UPDATE produtos SET status = 0 WHERE categoria_id = ?", [id]);
    }

    async countByCategoria(id) {
        const [rows] = await pool.query('SELECT COUNT(*) as total FROM produtos WHERE categoria_id = ?', [id]);
        return rows[0].total;
    }

    async creatProduct(produto) {
        const [result] = await pool.query(`INSERT INTO produtos(nome, descricao, preco, quantidade_estoque, status, marca, modelo, garantia_meses, destaque, categoria_id) VALUES (?,?,?,?,?,?,?,?,?,?)`,
            [produto.nome, produto.descricao, produto.preco, produto.quantidade_estoque, produto.status, produto.marca, produto.modelo, produto.garantia_meses, produto.destaque, produto.categoria_id]);
        return result.insertId;
    }

    async update(id, produto) {
        const [result] = await pool.query(`UPDATE produtos SET nome = ?, descricao = ?, preco = ?, quantidade_estoque = ?, status = ?, destaque = ?, marca = ?, modelo = ?, garantia_meses = ?, categoria_id = ? WHERE id = ?`,
            [produto.nome, produto.descricao, produto.preco, produto.quantidade_estoque, produto.status, produto.destaque, produto.marca, produto.modelo, produto.garantia_meses, produto.categoria_id, id]);
        return result;
    }

    async delUser(id) {
        const [result] = await pool.query(`DELETE FROM produtos WHERE id = ?`, [id]);
        return result.affectedRows;
    }
}

export default new ProductRepository();