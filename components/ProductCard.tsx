import React, { memo, useMemo } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useModal } from '../context/ModalContext';
import { ShoppingCartIcon, HeartIcon } from './icons';
import Button from './Button';
import StarRating from './StarRating';

interface ProductCardProps {
  product: Product;
  style?: React.CSSProperties;
  isHighlighted?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, style, isHighlighted = false }) => {
  const { addToCart } = useCart();
  const { openModal } = useModal();
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const isInWishlist = wishlist.some(item => item.id === product.id);

  const averageRating = useMemo(() => {
    if (!product.reviews || product.reviews.length === 0) return 0;
    const total = product.reviews.reduce((sum, review) => sum + review.rating, 0);
    return total / product.reviews.length;
  }, [product.reviews]);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    openModal(product);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <Link to={`/product/${product.id}`} className={`bg-gray-800 border-2 rounded-lg overflow-hidden group transition-all duration-300 flex flex-col stagger-in ${isHighlighted ? 'border-red-600 shadow-2xl shadow-red-900/40' : 'border-gray-800 hover:border-red-600 hover:shadow-2xl hover:shadow-red-900/40'}`} style={style}>
      <div className="relative">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 transition-all duration-300"></div>
        {product.badge && <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold uppercase px-2 py-1 rounded">{product.badge}</span>}
        <button
          onClick={handleWishlistToggle}
          className="absolute top-3 right-3 bg-gray-900/50 p-2 rounded-full text-white hover:text-red-500 hover:bg-gray-900 transition-all duration-300"
          aria-label={isInWishlist ? "Remover da lista de desejos" : "Adicionar à lista de desejos"}
        >
          <HeartIcon className="w-6 h-6" isFilled={isInWishlist} />
        </button>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-black uppercase tracking-wider text-white">
          {product.name}
        </h3>
        {product.reviews.length > 0 && (
            <div className="flex items-center gap-2 mt-2">
                <StarRating rating={averageRating} />
                <span className="text-xs text-gray-400">({product.reviews.length})</span>
            </div>
        )}
        <p className="text-gray-400 mt-2 text-sm flex-grow">
          {product.description}
        </p>
        <div className="mt-6 flex justify-between items-center">
          <p className="text-2xl font-bold text-white">
            R$ {product.price.toFixed(2).replace('.', ',')}
          </p>
          <Button
            onClick={handleAddToCart}
            className="py-3 px-5 flex items-center gap-2 hover-glow"
            aria-label={`Adicionar ${product.name} ao carrinho`}
          >
            <ShoppingCartIcon className="h-5 w-5" />
            <span>Adicionar</span>
          </Button>
        </div>
      </div>
    </Link>
  );
};

export default memo(ProductCard);