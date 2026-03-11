import { produtos } from '../models/produtos.js';

export const listarProdutos = (req, res) => {
    const { categoria } = req.query;
    if (categoria) {
        const filtrados = produtos.filter(p => p.categoria.toLowerCase() === categoria.toLowerCase());
        return res.json(filtrados);
    }
    res.json(produtos);
};

export const venderProduto = (req, res) => {
    const { id } = req.params;
    const { quantidade } = req.body;
    const produto = produtos.find(p => p.id === parseInt(id));

    if (!produto) return res.status(404).json({ mensagem: "Produto não encontrado" });
    if (produto.estoque < quantidade) return res.status(400).json({ mensagem: "Estoque insuficiente" });

    produto.estoque -= quantidade;
    res.json(produto);
};