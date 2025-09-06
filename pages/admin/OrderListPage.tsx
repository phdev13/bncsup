import React, { useState, useMemo } from 'react';
import { useOrders } from '../../context/OrderContext';
import type { Order } from '../../types';
import { EyeIcon } from '../../components/icons';
import Pagination from '../../components/admin/Pagination';
import Button from '../../components/Button';

const ITEMS_PER_PAGE = 10;

const OrderStatusBadge: React.FC<{ status: Order['status'] }> = ({ status }) => {
    const colorClasses = {
        Pendente: 'bg-yellow-500/20 text-yellow-400',
        Enviado: 'bg-blue-500/20 text-blue-400',
        Entregue: 'bg-green-500/20 text-green-400',
    };
    return <span className={`px-2 py-1 text-xs font-bold rounded-full ${colorClasses[status]}`}>{status}</span>;
}

const OrderDetailsModal: React.FC<{ order: Order; onClose: () => void }> = ({ order, onClose }) => (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className="bg-gray-800 w-full max-w-2xl p-8 border-t-4 border-red-600" onClick={e => e.stopPropagation()}>
            <h2 className="text-2xl font-bold uppercase text-white mb-4">Detalhes do Pedido #{order.id.slice(-6)}</h2>
            <div className="text-gray-300 mb-6 space-y-1">
                <p><strong>Data:</strong> {new Date(order.date).toLocaleString('pt-BR')}</p>
                <p><strong>Status:</strong> <OrderStatusBadge status={order.status} /></p>
                {order.appliedCoupon && (
                  <p><strong>Cupom Aplicado:</strong> {order.appliedCoupon.code} (-R$ {order.appliedCoupon.discount.toFixed(2).replace('.', ',')})</p>
                )}
                <p><strong>Total:</strong> <span className="font-bold text-red-500">R$ {order.total.toFixed(2).replace('.', ',')}</span></p>
            </div>
            <h4 className="font-bold uppercase mb-4">Itens:</h4>
            <ul className="space-y-3 max-h-64 overflow-y-auto pr-2">
                {order.items.map(item => (
                    <li key={item.id} className="flex items-center gap-4 bg-gray-900 p-2">
                        <img src={item.images[0]} alt={item.name} className="w-16 h-16 object-cover" />
                        <div className="flex-grow">
                            <p className="font-bold text-white">{item.name}</p>
                            <p className="text-sm text-gray-400">Qtd: {item.quantity}</p>
                        </div>
                        <p className="font-semibold">R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}</p>
                    </li>
                ))}
            </ul>
            <div className="text-right mt-8">
                <Button variant="secondary" onClick={onClose}>Fechar</Button>
            </div>
        </div>
    </div>
);


const OrderListPage: React.FC = () => {
    const { orders, updateOrderStatus } = useOrders();
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
    const [orderToUpdate, setOrderToUpdate] = useState<Order | null>(null);
    const [newStatus, setNewStatus] = useState<Order['status']>('Pendente');

    const sortedOrders = useMemo(() => {
        return [...orders].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }, [orders]);

    const paginatedOrders = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        return sortedOrders.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [sortedOrders, currentPage]);

    const totalPages = Math.ceil(sortedOrders.length / ITEMS_PER_PAGE);

    const openStatusModal = (order: Order) => {
        setOrderToUpdate(order);
        setNewStatus(order.status);
        setIsStatusModalOpen(true);
    };

    const handleConfirmStatusChange = () => {
        if (orderToUpdate) {
            updateOrderStatus(orderToUpdate.id, newStatus);
        }
        setIsStatusModalOpen(false);
        setOrderToUpdate(null);
    };

    return (
        <div className="p-8">
            <header className="mb-10">
                <h1 className="text-4xl font-black uppercase tracking-wider text-white">Pedidos</h1>
                <p className="text-gray-400 mt-1">Gerencie o histórico de vendas da sua loja.</p>
            </header>

             <div className="bg-gray-900 rounded-lg border border-gray-700/50 overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-300">
                    <thead className="text-xs text-white uppercase bg-gray-700/50">
                        <tr>
                            <th scope="col" className="px-6 py-3">ID do Pedido</th>
                            <th scope="col" className="px-6 py-3">Data</th>
                            <th scope="col" className="px-6 py-3">Total</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                            <th scope="col" className="px-6 py-3 text-center">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedOrders.map(order => (
                            <tr key={order.id} className="bg-gray-900 border-b border-gray-700/50 hover:bg-gray-800/60">
                                <td className="px-6 py-4 font-bold text-white">#{order.id.slice(-6)}</td>
                                <td className="px-6 py-4">{new Date(order.date).toLocaleDateString('pt-BR')}</td>
                                <td className="px-6 py-4">R$ {order.total.toFixed(2).replace('.', ',')}</td>
                                <td className="px-6 py-4">
                                    <OrderStatusBadge status={order.status} />
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center justify-center gap-4">
                                        <Button variant="secondary" onClick={() => openStatusModal(order)} className="!py-2 !px-4">Alterar</Button>
                                        <button onClick={() => setSelectedOrder(order)} className="text-blue-400 hover:text-blue-300 transition-colors p-2" aria-label="Ver detalhes">
                                            <EyeIcon className="w-5 h-5"/>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                         {orders.length === 0 && (
                            <tr>
                                <td colSpan={5} className="text-center py-10 text-gray-400">
                                    Nenhum pedido encontrado.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {totalPages > 1 && (
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
            )}

            {selectedOrder && <OrderDetailsModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />}
            
            {isStatusModalOpen && orderToUpdate && (
                <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={() => setIsStatusModalOpen(false)}>
                    <div className="bg-gray-800 w-full max-w-md p-8 border-t-4 border-red-600" onClick={e => e.stopPropagation()}>
                        <h2 className="text-2xl font-bold uppercase text-white mb-4">Alterar Status do Pedido #{orderToUpdate.id.slice(-6)}</h2>
                        <div className="mb-6">
                            <label htmlFor="status-select" className="block text-sm font-bold uppercase tracking-wider mb-2">Novo Status</label>
                            <select 
                                id="status-select"
                                value={newStatus}
                                onChange={(e) => setNewStatus(e.target.value as Order['status'])}
                                className="bg-gray-700 border-gray-600 text-white text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5"
                            >
                                <option value="Pendente">Pendente</option>
                                <option value="Enviado">Enviado</option>
                                <option value="Entregue">Entregue</option>
                            </select>
                        </div>
                        <div className="flex justify-end gap-4">
                            <Button variant="secondary" onClick={() => setIsStatusModalOpen(false)}>Cancelar</Button>
                            <Button onClick={handleConfirmStatusChange}>Confirmar Alteração</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default OrderListPage;