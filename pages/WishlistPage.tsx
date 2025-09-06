
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';
import { useToast } from '../context/ToastContext';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import { TrashIcon, ShoppingCartIcon } from '../components/icons';
import type { Product } from '../types';

const WishlistPage: React.FC = () => {
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlist();
  const { addMultipleToCart, addToCart } = useCart();
  const { products } = useProducts();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleAddAllToCart = () => {
    if (wishlist.length > 0) {
      addMultipleToCart(wishlist);
      showToast(`${wishlist.length} item(s) adicionado(s) ao carrinho!`);
      clearWishlist();
    }
  };

  const handleClearWishlist = () => {
    if (wishlist.length > 0) {
      clearWishlist();
      showToast('Lista de Desejos limpa com sucesso!');
    }
  };

  const handleSingleAddToCart = (product: Product) => {
    addToCart(product);
    removeFromWishlist(product.id);
    showToast(`${product.name} adicionado ao carrinho!`);
  };

  const bestRatedProducts = React.useMemo(() => {
    const getAverageRating = (product: Product) => {
      if (!product.reviews || product.reviews.length === 0) return 0;
      const total = product.reviews.reduce((sum, review) => sum + review.rating, 0);
      return total / product.reviews.length;
    };
    return [...products]
      .sort((a, b) => {
        if (b.reviews.length !== a.reviews.length) {
          return b.reviews.length - a.reviews.length;
        }
        const avgA = getAverageRating(a);
        const avgB = getAverageRating(b);
        return avgB - avgA;
      })
      .slice(0, 4);
  }, [products]);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={<>Sua Lista de <span className="text-red-600">Desejos</span></>}
        subtitle="Seus produtos favoritos, salvos em um só lugar."
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {wishlist.length > 0 ? (
          <>
            <div className="flex flex-col sm:flex-row justify-end items-center gap-4 mb-8">
              <Button onClick={handleAddAllToCart}>Adicionar Tudo ao Carrinho</Button>
              <Button onClick={handleClearWishlist} variant="secondary">Limpar Lista</Button>
            </div>
            <div className="space-y-4">
              {wishlist.map((product) => (
                <div key={product.id} className="flex flex-col sm:flex-row items-center gap-6 bg-gray-800 p-4">
                  <img src={product.images[0]} alt={product.name} className="w-24 h-24 object-cover" />
                  <div className="flex-grow text-center sm:text-left">
                    <Link to={`/product/${product.id}`} className="font-bold uppercase hover:text-red-500 transition-colors">{product.name}</Link>
                    <p className="text-gray-400 text-lg font-bold">R$ {product.price.toFixed(2).replace('.', ',')}</p>
                  </div>
                  <div className="flex items-center gap-4">
                     <Button onClick={() => handleSingleAddToCart(product)} className="flex items-center gap-2">
                       <ShoppingCartIcon className="w-5 h-5" />
                       Adicionar
                     </Button>
                    <button onClick={() => removeFromWishlist(product.id)} className="p-3 text-gray-500 hover:text-red-500 transition-colors" aria-label={`Remover ${product.name}`}>
                      <TrashIcon className="h-6 w-6" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <h3 className="text-2xl font-bold">Sua lista de desejos está vazia</h3>
            <p className="text-gray-400 mt-2">Clique no coração nos produtos para salvá-los aqui.</p>
            <Button onClick={() => navigate('/shop')} className="mt-8 text-lg py-4 px-10 hover-glow">
              Explorar Produtos
            </Button>
            
            {bestRatedProducts.length > 0 && (
                <section className="mt-20 pt-16 border-t border-gray-700/50">
                    <h2 className="text-3xl md:text-4xl font-black uppercase tracking-wider text-center">
                        Confira nossos <span className="text-red-600">Melhores Avaliados</span>
                    </h2>
                    <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {bestRatedProducts.map(p => <ProductCard key={p.id} product={p} />)}
                    </div>
                </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
