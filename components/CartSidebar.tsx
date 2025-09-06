import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { XMarkIcon, TrashIcon } from './icons';
import Button from './Button';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose }) => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();

  const handleQuantityChange = (id: number, currentQuantity: number, change: number) => {
      const newQuantity = currentQuantity + change;
      if (newQuantity > 0) {
          updateQuantity(id, newQuantity);
      } else {
          removeFromCart(id);
      }
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-heading"
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-gray-900 shadow-2xl z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-gray-700">
            <h2 id="cart-heading" className="text-2xl font-black uppercase tracking-wider">Seu Carrinho ({cartCount})</h2>
            <button onClick={onClose} className="p-1 text-gray-400 hover:text-white transition-colors" aria-label="Fechar carrinho">
              <XMarkIcon className="h-7 w-7" />
            </button>
          </div>

          {cartItems.length === 0 ? (
            <div className="flex-grow flex flex-col items-center justify-center text-center p-6">
              <p className="text-gray-400">Seu carrinho está vazio.</p>
              <Link to="/shop" onClick={onClose} className="mt-6">
                <Button>Ver Produtos</Button>
              </Link>
            </div>
          ) : (
            <>
              <div className="flex-grow overflow-y-auto p-6">
                <ul className="space-y-4">
                  {cartItems.map(item => (
                    <li key={item.id} className="flex items-center gap-4">
                      <img src={item.images[0]} alt={item.name} className="w-20 h-20 object-cover" />
                      <div className="flex-grow">
                        <h3 className="font-bold uppercase text-sm">{item.name}</h3>
                        <p className="text-red-500 font-bold">R$ {item.price.toFixed(2).replace('.', ',')}</p>
                        <div className="flex items-center mt-2">
                          <button onClick={() => handleQuantityChange(item.id, item.quantity, -1)} className="w-7 h-7 bg-gray-700 flex items-center justify-center font-bold hover:bg-gray-600" aria-label={`Diminuir quantidade de ${item.name}`}>-</button>
                          <span className="w-10 text-center font-bold" aria-live="polite">{item.quantity}</span>
                          <button onClick={() => handleQuantityChange(item.id, item.quantity, 1)} className="w-7 h-7 bg-gray-700 flex items-center justify-center font-bold hover:bg-gray-600" aria-label={`Aumentar quantidade de ${item.name}`}>+</button>
                        </div>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="p-1 text-gray-500 hover:text-red-500 transition-colors" aria-label={`Remover ${item.name} do carrinho`}>
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 border-t border-gray-700">
                <div className="flex justify-between items-center font-bold text-lg">
                  <span>Subtotal</span>
                  <span>R$ {cartTotal.toFixed(2).replace('.', ',')}</span>
                </div>
                <Link to="/cart" onClick={onClose} className="w-full block mt-4">
                    <Button className="w-full text-lg py-4">
                        Ver Carrinho
                    </Button>
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default CartSidebar;