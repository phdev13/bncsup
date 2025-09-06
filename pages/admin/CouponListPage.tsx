import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCoupons } from '../../context/CouponContext';
import type { Coupon } from '../../types';
import Button from '../../components/Button';
import ConfirmationModal from '../../components/admin/ConfirmationModal';
import { PlusIcon, PencilIcon, TrashIcon } from '../../components/icons';

const CouponListPage: React.FC = () => {
    const { coupons, deleteCoupon, updateCoupon } = useCoupons();
    const navigate = useNavigate();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [couponToDelete, setCouponToDelete] = useState<Coupon | null>(null);

    const openConfirmationModal = (coupon: Coupon) => {
        setCouponToDelete(coupon);
        setIsModalOpen(true);
    };

    const handleConfirmDelete = () => {
        if (couponToDelete) {
            deleteCoupon(couponToDelete.id);
        }
        setIsModalOpen(false);
        setCouponToDelete(null);
    };

    const toggleCouponStatus = (coupon: Coupon) => {
        updateCoupon({ ...coupon, isActive: !coupon.isActive });
    };

    return (
        <div className="p-8">
            <header className="flex flex-col md:flex-row justify-between md:items-center mb-10 gap-4">
                <div>
                    <h1 className="text-4xl font-black uppercase tracking-wider text-white">Cupons</h1>
                    <p className="text-gray-400 mt-1">Gerencie os cupons de desconto da sua loja.</p>
                </div>
                <Link to="/admin/coupons/new">
                    <Button className="flex items-center gap-2 w-full md:w-auto"><PlusIcon className="w-5 h-5"/>Criar Cupom</Button>
                </Link>
            </header>

            <div className="bg-gray-900 rounded-lg border border-gray-700/50 overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-300">
                    <thead className="text-xs text-white uppercase bg-gray-700/50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Código</th>
                            <th scope="col" className="px-6 py-3">Desconto (%)</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                            <th scope="col" className="px-6 py-3 text-right">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {coupons.map(coupon => (
                            <tr key={coupon.id} className="bg-gray-900 border-b border-gray-700/50 hover:bg-gray-800/60">
                                <td className="px-6 py-4 font-bold text-white uppercase">{coupon.code}</td>
                                <td className="px-6 py-4">{coupon.discountPercent}%</td>
                                <td className="px-6 py-4">
                                    <button onClick={() => toggleCouponStatus(coupon)} className={`px-2 py-1 text-xs font-bold rounded-full ${coupon.isActive ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
                                        {coupon.isActive ? 'Ativo' : 'Inativo'}
                                    </button>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end items-center gap-4">
                                        <button onClick={() => navigate(`/admin/coupons/edit/${coupon.id}`)} className="text-blue-400 hover:text-blue-300"><PencilIcon className="w-5 h-5"/></button>
                                        <button onClick={() => openConfirmationModal(coupon)} className="text-red-500 hover:text-red-400"><TrashIcon className="w-5 h-5"/></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                         {coupons.length === 0 && (
                            <tr><td colSpan={4} className="text-center py-10 text-gray-400">Nenhum cupom criado.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            <ConfirmationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={handleConfirmDelete}
                title="Confirmar Exclusão"
                message={<p>Tem certeza que deseja excluir o cupom <strong>{couponToDelete?.code}</strong>? Esta ação não pode ser desfeita.</p>}
            />
        </div>
    );
};

export default CouponListPage;
