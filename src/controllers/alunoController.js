import { alunos } from '../models/alunos.js';

export const criarAluno = (req, res) => {
    const { nome, nota } = req.body;
    const novoAluno = { id: alunos.length + 1, nome, nota };
    alunos.push(novoAluno);
    res.status(201).json(novoAluno);
};

export const listarAlunos = (req, res) => res.json(alunos);