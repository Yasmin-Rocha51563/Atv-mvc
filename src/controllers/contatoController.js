import { contatos } from '../models/contatos.js';

export const listarContatos = (req, res) => res.json(contatos);

export const criarContato = (req, res) => {
    const { nome, telefone, email } = req.body;
    // Validação básica conforme solicitado no exercício
    if (!nome || !telefone) {
        return res.status(400).json({ mensagem: "nome e telefone foram enviados, retornando status 400 com mensagem de erro quando ausentes." });
    }
    const novo = { id: Date.now(), nome, telefone, email };
    contatos.push(novo);
    res.status(201).json(novo);
};