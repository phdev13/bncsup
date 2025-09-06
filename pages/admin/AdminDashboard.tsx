import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../../context/ProductContext';
import { useOrders } from '../../context/OrderContext';
import { useCoupons } from '../../context/CouponContext';
import StatCard from '../../components/admin/StatCard';
import BarChart from '../../components/admin/BarChart';
import { BoxIcon, PlusIcon, DocumentTextIcon, ChatBubbleLeftRightIcon, TicketIcon } from '../../components/icons';
import Button from '../../components/Button';

const AdminDashboard: React.FC = () => {
    const { products } = useProducts();
    const { orders } = useOrders();
    const { coupons } = useCoupons();
    
    const recentOrders = [...orders].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const pendingOrdersCount = orders.filter(o => o.status === 'Pendente').length;
    const activeCouponsCount = coupons.filter(c => c.isActive).length;

    const chartData = useMemo(() => {
        const counts = products.reduce((acc, product) => {
            acc[product.category] = (acc[product.category] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        
        return Object.entries(counts).map(([label, value]) => ({ label, value }));
    }, [products]);

    return (
        <div className="p-8">
            <header className="mb-10">
                <h1 className="text-4xl font-black uppercase tracking-wider text-white">Dashboard</h1>
                <p className="text-gray-400 mt-1">Visão geral do seu e-commerce.</p>
            </header>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                <StatCard title="Receita Total (mock)" value={`R$ ${totalRevenue.toFixed(2).replace('.', ',')}`} icon={<DocumentTextIcon className="w-8 h-8"/>} />
                <StatCard title="Total de Pedidos" value={orders.length} icon={<DocumentTextIcon className="w-8 h-8"/>} />
                <StatCard title="Pedidos Pendentes" value={pendingOrdersCount} icon={<DocumentTextIcon className="w-8 h-8 text-yellow-400"/>} />
                <StatCard title="Cupons Ativos" value={activeCouponsCount} icon={<TicketIcon className="w-8 h-8"/>} />
                <StatCard title="Total de Produtos" value={products.length} icon={<BoxIcon className="w-8 h-8"/>} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                <div className="lg:col-span-3 bg-gray-900 p-6 rounded-lg border border-gray-700/50">
                    <h2 className="text-xl font-bold uppercase mb-4">Produtos por Categoria</h2>
                     <div className="h-80">
                        {chartData.length > 0 ? <BarChart data={chartData} /> : <p className="text-gray-500 text-center mt-10">Não há dados de produtos para exibir.</p>}
                    </div>
                </div>

                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-gray-900 p-6 rounded-lg border border-gray-700/50">
                        <h2 className="text-xl font-bold uppercase mb-4">Ações Rápidas</h2>
                        <div className="space-y-3">
                            <Link to="/admin/products/new">
                                <Button className="w-full flex items-center justify-center gap-2" variant="primary">
                                    <PlusIcon className="w-5 h-5" />
                                    Adicionar Novo Produto
                                </Button>
                            </Link>
                             <Link to="/admin/orders">
                                <Button className="w-full" variant="secondary">Ver Todos os Pedidos</Button>
                            </Link>
                        </div>
                    </div>
                    
                    <div className="bg-gray-900 p-6 rounded-lg border border-gray-700/50">
                        <h2 className="text-xl font-bold uppercase mb-4">Últimos Pedidos</h2>
                         {recentOrders.length > 0 ? (
                             <ul className="space-y-3">
                                {recentOrders.map(order => (
                                    <li key={order.id} className="flex items-center justify-between p-3 bg-gray-800 rounded-md">
                                        <div>
                                            <p className="font-bold text-white">Pedido #{order.id.slice(-6)}</p>
                                            <p className="text-xs text-gray-400">{new Date(order.date).toLocaleDateString('pt-BR')}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-red-500">R$ {order.total.toFixed(2).replace('.', ',')}</p>
                                            <span className={`text-xs font-bold ${order.status === 'Pendente' ? 'text-yellow-400' : order.status === 'Entregue' ? 'text-green-400' : 'text-blue-400'}`}>{order.status}</span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-gray-400">Nenhum pedido realizado ainda.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;