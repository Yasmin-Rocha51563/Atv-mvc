import { tarefas } from '../models/tarefas.js';

export const deletarTarefa = (req, res) => {
    const { id } = req.params;
    const index = tarefas.findIndex(t => t.id === parseInt(id));

    if (index === -1) return res.status(404).send(); // Não encontrado
    
    tarefas.splice(index, 1);
    res.status(204).send(); // Removida com sucesso (sem corpo)
};

export const atualizarStatus = (req, res) => {
    const { id } = req.params;
    const { concluida } = req.body;
    const tarefa = tarefas.find(t => t.id === parseInt(id));

    if (!tarefa) return res.status(404).send();
    
    tarefa.concluida = concluida;
    res.json(tarefa);
};