import { pedidos } from '../models/pedidos.js';
import { clientes } from '../models/clientes.js';

export const listarPedidosComClientes = (req, res) => {
    const resultado = pedidos.map(pedido => {
        const clienteEncontrado = clientes.find(c => c.id === pedido.clienteId);
        return {
            ...pedido,
            cliente: clienteEncontrado 
        };
    });
    
    res.json(resultado);
};