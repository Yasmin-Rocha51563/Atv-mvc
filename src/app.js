import express from 'express';
import { listarProdutos, venderProduto } from './controllers/produtoController.js';
import { listarPedidosComClientes } from './controllers/pedidoController.js';
import { criarAluno, listarAlunos } from './controllers/alunoController.js';
import { listarContatos, criarContato } from './controllers/contatoController.js';
import { deletarTarefa, atualizarStatus } from './controllers/tarefaController.js';
import { listarFilmes } from './controllers/filmeController.js';

const app = express();
app.use(express.json()); 

app.get('/produtos', listarProdutos);
app.post('/produtos/:id/vender', venderProduto);

app.get('/pedidos', listarPedidosComClientes);

app.get('/alunos', listarAlunos);
app.post('/alunos', criarAluno);

app.get('/contatos', listarContatos);
app.post('/contatos', criarContato);

app.put('/tarefas/:id', atualizarStatus);
app.delete('/tarefas/:id', deletarTarefa);

app.get('/filmes', listarFilmes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));