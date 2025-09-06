import React from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import { useCart } from '../context/CartContext';
import { XMarkIcon, CheckCircleIcon } from './icons';
import Button from './Button';

const AddToCartModal: React.FC = () => {
  const { isModalOpen, modalProduct, closeModal } = useModal();
  const { cartTotal } = useCart();

  if (!isModalOpen || !modalProduct) {
    return null;
  }

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 animate-fade-in"
        onClick={closeModal}
      >
        <div 
          className="bg-gray-800 w-full max-w-lg relative p-8 border-t-4 border-red-600"
          onClick={e => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <button onClick={closeModal} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors" aria-label="Fechar modal">
            <XMarkIcon className="h-7 w-7" />
          </button>

          <div className="flex items-center gap-4 mb-6">
            <CheckCircleIcon className="h-8 w-8 text-green-500" />
            <h2 id="modal-title" className="text-xl font-bold uppercase text-white">Adicionado ao Carrinho!</h2>
          </div>
          
          <div className="flex gap-4 p-4 bg-gray-900">
            <img src={modalProduct.images[0]} alt={modalProduct.name} className="w-24 h-24 object-cover" />
            <div className="flex-grow">
              <h3 className="font-bold uppercase">{modalProduct.name}</h3>
              <p className="text-lg font-bold text-red-500">R$ {modalProduct.price.toFixed(2).replace('.', ',')}</p>
            </div>
          </div>

          <div className="mt-6 border-t border-gray-700 pt-4">
             <div className="flex justify-between items-center text-lg font-bold">
                <span>Subtotal do Carrinho:</span>
                <span>R$ {cartTotal.toFixed(2).replace('.', ',')}</span>
             </div>
          </div>
          
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Button variant="secondary" onClick={closeModal}>
                Continuar Comprando
            </Button>
            <Link to="/cart">
                <Button onClick={closeModal} className="w-full">
                    Ir para o Carrinho
                </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddToCartModal;
