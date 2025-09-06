import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import { TrashIcon, ArrowUturnLeftIcon } from '../components/icons';
import { Input } from '../components/Input';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../context/ProductContext';
import { useToast } from '../context/ToastContext';

const CartPage: React.FC = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, cartCount, applyCoupon, removeCoupon, appliedCoupon, discountAmount, finalTotal } = useCart();
  const { products } = useProducts();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [couponCode, setCouponCode] = useState('');
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);

  const handleQuantityChange = (id: number, quantity: number) => {
    if (quantity > 0) {
      updateQuantity(id, quantity);
    }
  };
  
  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode) return;
    setIsApplyingCoupon(true);
    const success = await applyCoupon(couponCode);
    if (success) {
        showToast('Cupom aplicado com sucesso!');
    } else {
        showToast('Cupom inválido ou expirado.', 'error');
    }
    setCouponCode('');
    setIsApplyingCoupon(false);
  };

  const suggestedProducts = products.filter(p => !cartItems.some(item => item.id === p.id)).slice(0, 4);

  if (cartCount === 0) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center animate-fade-in">
        <h1 className="text-4xl font-black uppercase">Seu carrinho está vazio</h1>
        <p className="text-gray-400 mt-4">Adicione produtos para começar a montar seu pedido.</p>
        <Button onClick={() => navigate('/shop')} className="mt-8 text-lg py-4 px-10 hover-glow">
          Ir para a Loja
        </Button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <PageHeader title="Seu Carrinho" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="flex justify-between items-baseline mb-4">
              <h2 className="text-2xl font-bold uppercase">Seus Itens</h2>
              <Link to="/shop" className="inline-flex items-center gap-2 text-gray-300 hover:text-red-500 font-bold uppercase tracking-wider transition-colors text-sm">
                  <ArrowUturnLeftIcon className="w-4 h-4" />
                  Continuar Comprando
              </Link>
            </div>
            <ul className="space-y-6">
              {cartItems.map(item => (
                <li key={item.id} className="flex flex-col sm:flex-row items-center gap-6 bg-gray-800 p-4">
                  <img src={item.images[0]} alt={item.name} className="w-24 h-24 object-cover" />
                  <div className="flex-grow text-center sm:text-left">
                    <Link to={`/product/${item.id}`} className="font-bold uppercase hover:text-red-500 transition-colors">{item.name}</Link>
                    <p className="text-gray-400">R$ {item.price.toFixed(2).replace('.', ',')}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value, 10))}
                      className="w-16 bg-gray-700 text-center font-bold p-2"
                      aria-label={`Quantidade de ${item.name}`}
                    />
                  </div>
                  <p className="font-bold text-lg w-28 text-center">R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}</p>
                  <button onClick={() => removeFromCart(item.id)} className="p-2 text-gray-500 hover:text-red-500 transition-colors" aria-label={`Remover ${item.name}`}>
                    <TrashIcon className="h-6 w-6" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Order Summary */}
          <div className="bg-gray-800 p-8 h-fit sticky top-24">
            <h2 className="text-2xl font-bold uppercase mb-6 text-center">Resumo do Pedido</h2>
            <div className="space-y-4 mb-6 border-b border-gray-700 pb-6">
                <div className="flex justify-between">
                    <span>Subtotal ({cartCount} {cartCount > 1 ? 'itens' : 'item'})</span>
                    <span>R$ {cartTotal.toFixed(2).replace('.', ',')}</span>
                </div>
                 {appliedCoupon && (
                    <div className="flex justify-between text-green-400">
                        <span>Desconto ({appliedCoupon.code})</span>
                        <span>- R$ {discountAmount.toFixed(2).replace('.', ',')}</span>
                    </div>
                )}
                 <div className="flex justify-between">
                    <span>Frete</span>
                    <span className="text-green-500">Grátis</span>
                </div>
            </div>
            <div className="flex justify-between items-center text-xl font-black uppercase mb-6">
                <span>Total</span>
                <span>R$ {finalTotal.toFixed(2).replace('.', ',')}</span>
            </div>
            {!appliedCoupon ? (
                <form className="space-y-4 mb-6" onSubmit={handleApplyCoupon}>
                    <Input label="Cupom de Desconto" id="coupon" name="coupon" type="text" placeholder="INSIRA SEU CUPOM" value={couponCode} onChange={(e) => setCouponCode(e.target.value)} />
                    <Button type="submit" variant="secondary" className="w-full" disabled={isApplyingCoupon}>
                        {isApplyingCoupon ? 'Aplicando...' : 'Aplicar Cupom'}
                    </Button>
                </form>
            ) : (
                <div className="mb-6 text-center">
                    <p className="text-green-400 font-bold">Cupom "{appliedCoupon.code}" aplicado!</p>
                    <button onClick={removeCoupon} className="text-xs text-red-500 hover:underline">Remover</button>
                </div>
            )}
            <Link to="/checkout" className="w-full block">
                <Button className="w-full text-lg py-4 hover-glow">
                    Finalizar Compra
                </Button>
            </Link>
          </div>
        </div>
      </div>
      
      {suggestedProducts.length > 0 && (
        <section className="py-20 bg-black">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-wider text-center">
              Você também pode <span className="text-red-600">gostar</span>
            </h2>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {suggestedProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default CartPage;