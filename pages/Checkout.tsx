import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import Button from '../components/Button';
import { Input } from '../components/Input';
import PageHeader from '../components/PageHeader';

const Checkout: React.FC = () => {
  const { cartItems, cartTotal, finalTotal, appliedCoupon, discountAmount, clearCart } = useCart();
  const { addOrder } = useOrders();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      alert("Seu carrinho está vazio!");
      navigate('/cart');
      return;
    }
    addOrder({
        items: cartItems,
        total: finalTotal,
        appliedCoupon: appliedCoupon ? { code: appliedCoupon.code, discount: discountAmount } : undefined,
    });
    clearCart();
    navigate('/confirmation');
  };
  
  if (cartItems.length === 0) {
      return (
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center animate-fade-in">
                <h1 className="text-4xl font-black uppercase">Seu carrinho está vazio</h1>
                <p className="text-gray-400 mt-4">Adicione produtos para continuar.</p>
                <Button onClick={() => navigate('/shop')} className="mt-8 text-lg py-4 px-10">
                    Ir para a Loja
                </Button>
          </div>
      )
  }

  return (
    <div className="animate-fade-in">
        <PageHeader title={<>Finalizar <span className="text-red-600">Pedido</span></>} />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form Section */}
            <div className="lg:col-span-2 bg-gray-800 p-8 space-y-8">
                <div>
                    <h2 className="text-2xl font-bold uppercase mb-4">Informações de Contato</h2>
                    <div className="space-y-4">
                        <Input label="Nome Completo" type="text" id="fullname" required />
                        <Input label="E-mail" type="email" id="email" required />
                    </div>
                </div>
                <div>
                    <h2 className="text-2xl font-bold uppercase mb-4">Endereço de Entrega</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2"><Input label="Endereço" type="text" id="address" required /></div>
                        <Input label="Número" type="text" id="number" required />
                        <Input label="Complemento" type="text" id="complement" />
                        <Input label="CEP" type="text" id="zip" required />
                        <Input label="Cidade" type="text" id="city" required />
                    </div>
                </div>
                <div>
                    <h2 className="text-2xl font-bold uppercase mb-4">Forma de Pagamento</h2>
                    <div className="bg-gray-700 p-4 border border-gray-600">
                        <p className="text-gray-400">Funcionalidade de pagamento mockada. Clique em finalizar para concluir.</p>
                    </div>
                </div>
            </div>

            {/* Order Summary */}
            <div className="bg-gray-800 p-8 h-fit sticky top-24">
                <h2 className="text-2xl font-bold uppercase mb-6 text-center">Resumo do Pedido</h2>
                <div className="space-y-4 mb-6">
                    {cartItems.map(item => (
                        <div key={item.id} className="flex justify-between items-start gap-4 text-sm">
                            <img src={item.images[0]} alt={item.name} className="w-12 h-12 object-cover" />
                            <span className="text-gray-300 flex-1">{item.name} <span className="text-xs">(x{item.quantity})</span></span>
                            <span className="font-bold text-right">R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}</span>
                        </div>
                    ))}
                </div>
                <div className="space-y-2 mb-6 border-y border-gray-700 py-4">
                    <div className="flex justify-between items-center text-gray-300">
                        <span>Subtotal</span>
                        <span>R$ {cartTotal.toFixed(2).replace('.', ',')}</span>
                    </div>
                    {appliedCoupon && (
                        <div className="flex justify-between items-center text-green-400">
                            <span>Desconto ({appliedCoupon.code})</span>
                            <span>- R$ {discountAmount.toFixed(2).replace('.', ',')}</span>
                        </div>
                    )}
                </div>
                <div className="flex justify-between items-center text-xl font-black uppercase">
                    <span>Total</span>
                    <span>R$ {finalTotal.toFixed(2).replace('.', ',')}</span>
                </div>
                <Button type="submit" className="w-full mt-8 text-lg py-4">
                    Finalizar Pedido
                </Button>
            </div>
          </form>
        </div>
    </div>
  );
};

export default Checkout;