import { filmes } from '../models/filmes.js';

export const listarFilmes = (req, res) => {
    let filtrados = [...filmes];
    const { genero, titulo } = req.query;

    if (genero) {
        filtrados = filtrados.filter(f => f.genero.toLowerCase() === genero.toLowerCase());
    }

    if (titulo) {
        filtrados = filtrados.filter(f => f.titulo.toLowerCase().includes(titulo.toLowerCase()));
    }

    res.json(filtrados);
};