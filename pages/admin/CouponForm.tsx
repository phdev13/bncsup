import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCoupons } from '../../context/CouponContext';
import { useToast } from '../../context/ToastContext';
import type { Coupon } from '../../types';
import Button from '../../components/Button';
import { Input } from '../../components/Input';

const CouponForm: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { getCouponById, addCoupon, updateCoupon } = useCoupons();
    const { showToast } = useToast();
    const isEditMode = Boolean(id);
    const [coupon, setCoupon] = useState<Omit<Coupon, 'id'>>({
        code: '',
        discountPercent: 10,
        isActive: true,
    });
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (isEditMode) {
            const existingCoupon = getCouponById(Number(id));
            if (existingCoupon) {
                setCoupon(existingCoupon);
            } else {
                navigate('/admin/coupons');
            }
        }
    }, [id, isEditMode, getCouponById, navigate]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setCoupon(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : (name === 'code' ? value.toUpperCase() : value),
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        setTimeout(() => {
            if (isEditMode) {
                updateCoupon({ ...coupon, id: Number(id) });
                showToast('Cupom atualizado com sucesso!');
            } else {
                addCoupon(coupon);
                showToast('Cupom criado com sucesso!');
            }
            setIsSaving(false);
            navigate('/admin/coupons');
        }, 500);
    };

    return (
        <div className="p-8">
            <header className="mb-10">
                <h1 className="text-4xl font-black uppercase tracking-wider text-white">
                    {isEditMode ? 'Editar Cupom' : 'Criar Novo Cupom'}
                </h1>
            </header>
            <form onSubmit={handleSubmit} className="max-w-xl bg-gray-900 p-8 rounded-lg border border-gray-700/50 space-y-6">
                <Input label="Código do Cupom" name="code" value={coupon.code} onChange={handleChange} required />
                <Input label="Percentual de Desconto" name="discountPercent" type="number" step="1" min="1" max="100" value={coupon.discountPercent} onChange={handleChange} required />
                <div className="flex items-center gap-3">
                    <input type="checkbox" id="isActive" name="isActive" checked={coupon.isActive} onChange={handleChange} className="h-5 w-5 rounded bg-gray-700 border-gray-600 text-red-600 focus:ring-red-500" />
                    <label htmlFor="isActive" className="text-sm font-bold uppercase tracking-wider">Cupom Ativo</label>
                </div>
                <div className="flex justify-end gap-4 pt-4 border-t border-gray-700/50">
                    <Button type="button" variant="secondary" onClick={() => navigate('/admin/coupons')}>Cancelar</Button>
                    <Button type="submit" disabled={isSaving}>
                        {isSaving ? 'Salvando...' : 'Salvar'}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default CouponForm;
