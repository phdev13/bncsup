import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { useModal } from '../context/ModalContext';
import { useWishlist } from '../context/WishlistContext';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import StarRating from '../components/StarRating';
import { HeartIcon, ArrowUturnLeftIcon } from '../components/icons';
import { Input, Textarea } from '../components/Input';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getProductById, products, addReviewToProduct } = useProducts();
  const { addToCart } = useCart();
  const { openModal } = useModal();
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();

  const [product, setProduct] = useState(getProductById(Number(id)));
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState(product?.images[0]);
  const [isLoading, setIsLoading] = useState(true);

  // Review form state
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(0);

  useEffect(() => {
    setIsLoading(true);
    const foundProduct = getProductById(Number(id));
    setProduct(foundProduct);
    if (foundProduct) {
      setMainImage(foundProduct.images[0]);
    }
    // Simulate loading
    setTimeout(() => setIsLoading(false), 300); 
  }, [id, getProductById, products]);

  const averageRating = useMemo(() => {
    if (!product || product.reviews.length === 0) return 0;
    const total = product.reviews.reduce((sum, review) => sum + review.rating, 0);
    return total / product.reviews.length;
  }, [product]);

  if (isLoading) {
      return <div className="text-center py-20">Carregando produto...</div>
  }

  if (!product) {
    return (
        <div className="container mx-auto text-center py-20">
            <h1 className="text-3xl font-bold">Produto não encontrado</h1>
            <Link to="/shop"><Button className="mt-8">Voltar para a Loja</Button></Link>
        </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    openModal(product);
  };
  
  const isInWishlist = wishlist.some(item => item.id === product.id);
  const handleWishlistToggle = () => {
    if (isInWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };
  
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewRating > 0 && reviewAuthor && reviewComment) {
        addReviewToProduct(product.id, {
            productId: product.id,
            author: reviewAuthor,
            rating: reviewRating,
            comment: reviewComment,
        });
        alert('Avaliação enviada com sucesso! Obrigado pela sua contribuição.');
        setReviewAuthor('');
        setReviewComment('');
        setReviewRating(0);
    } else {
        alert("Por favor, preencha todos os campos da avaliação.");
    }
  };

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="animate-fade-in">
        <PageHeader title={product.name} />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Image Gallery */}
                <div>
                    <div className="relative w-full aspect-square overflow-hidden rounded-lg shadow-lg mb-4 zoom-container">
                        <img src={mainImage} alt={product.name} className="w-full h-full object-cover transition-transform duration-300 ease-in-out" />
                    </div>
                    <div className="flex gap-2">
                        {product.images.map((img, index) => (
                            <div key={index} className={`w-24 h-24 border-2 cursor-pointer ${mainImage === img ? 'border-red-600' : 'border-transparent'}`} onClick={() => setMainImage(img)}>
                                <img src={img} alt={`${product.name} thumbnail ${index + 1}`} className="w-full h-full object-cover"/>
                            </div>
                        ))}
                    </div>
                </div>
                {/* Product Info & Actions */}
                <div className="flex flex-col">
                    <h2 className="text-3xl font-black uppercase tracking-wider text-white">{product.name}</h2>
                    <div className="flex items-center gap-2 my-2">
                        <StarRating rating={averageRating} />
                        {product.reviews.length > 0 && (
                            <span className="text-gray-400">({product.reviews.length} {product.reviews.length > 1 ? 'avaliações' : 'avaliação'})</span>
                        )}
                    </div>
                    <p className="text-3xl font-bold text-red-500 my-4">R$ {product.price.toFixed(2).replace('.', ',')}</p>
                    <p className="text-gray-400 leading-relaxed mb-8">{product.description}</p>
                    
                    <div className="flex-grow"></div>

                    <div className="flex items-center gap-4 mt-auto">
                        <div className="flex items-center">
                            <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-12 h-12 bg-gray-700 flex items-center justify-center font-bold hover:bg-gray-600">-</button>
                            <span className="w-16 text-center font-bold text-lg">{quantity}</span>
                            <button onClick={() => setQuantity(q => q + 1)} className="w-12 h-12 bg-gray-700 flex items-center justify-center font-bold hover:bg-gray-600">+</button>
                        </div>
                        <Button onClick={handleAddToCart} className="flex-grow py-4 text-lg">Adicionar</Button>
                        <button
                          onClick={handleWishlistToggle}
                          className="p-3 bg-gray-700 text-white hover:text-red-500 hover:bg-gray-600 transition-all duration-300"
                          aria-label={isInWishlist ? "Remover da lista de desejos" : "Adicionar à lista de desejos"}
                        >
                          <HeartIcon className="w-6 h-6" isFilled={isInWishlist} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="my-12 py-12 border-y border-gray-700/50">
                <Link to="/shop" className="inline-flex items-center gap-2 text-gray-300 hover:text-red-500 font-bold uppercase tracking-wider transition-colors">
                    <ArrowUturnLeftIcon className="w-5 h-5" />
                    Voltar para a Loja
                </Link>
            </div>

            {/* Long Description Section */}
            <div>
                <h3 className="text-3xl font-black uppercase tracking-wider border-b-2 border-red-600 pb-3 mb-6 inline-block">
                    Descrição <span className="text-red-600">Completa</span>
                </h3>
                <div className="text-gray-300 leading-relaxed whitespace-pre-line prose prose-invert max-w-none prose-headings:uppercase prose-headings:text-red-500 prose-ul:list-disc prose-li:my-1">
                    <p>{product.longDescription}</p>
                </div>
            </div>

            {/* Reviews Section */}
            <div className="mt-20">
                 <h3 className="text-3xl font-black uppercase tracking-wider border-b-2 border-red-600 pb-3 mb-6 inline-block">
                    Avaliações dos <span className="text-red-600">Clientes</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Review Form */}
                    <div className="bg-gray-800 p-8">
                        <h4 className="text-2xl font-bold uppercase mb-4">Deixe sua avaliação</h4>
                        <form onSubmit={handleReviewSubmit} className="space-y-4">
                            <Input label="Seu Nome" value={reviewAuthor} onChange={(e) => setReviewAuthor(e.target.value)} required />
                            <div>
                                <label className="block text-sm font-bold uppercase tracking-wider mb-2">Sua Nota</label>
                                <StarRating rating={reviewRating} onRating={setReviewRating} isInteractive={true} />
                            </div>
                            <Textarea label="Seu Comentário" value={reviewComment} onChange={(e) => setReviewComment(e.target.value)} rows={4} required />
                            <Button type="submit" className="w-full py-3">Enviar Avaliação</Button>
                        </form>
                    </div>
                    {/* Review List */}
                    <div className="space-y-6 max-h-[40rem] overflow-y-auto pr-4">
                        {product.reviews.length > 0 ? (
                            product.reviews.sort((a,b) => b.id - a.id).map(review => (
                                <div key={review.id} className="bg-gray-800 p-6">
                                    <div className="flex justify-between items-center mb-2">
                                        <h5 className="font-bold uppercase text-white">{review.author}</h5>
                                        <span className="text-xs text-gray-400">{review.date}</span>
                                    </div>
                                    <StarRating rating={review.rating} />
                                    <p className="text-gray-300 mt-3">{review.comment}</p>
                                    {review.adminReply && (
                                        <div className="mt-4 bg-gray-900/50 border-l-4 border-red-600 p-4">
                                            <h6 className="font-bold text-sm uppercase text-red-500">Resposta da BNC Suplementos</h6>
                                            <p className="text-gray-300 text-sm mt-1">{review.adminReply.text}</p>
                                            <span className="text-xs text-gray-500 mt-2 block">{review.adminReply.date}</span>
                                        </div>
                                    )}
                                </div>
                            ))
                        ) : (
                            <div className="bg-gray-800 p-8 text-center">
                                <p className="text-gray-400">Este produto ainda não possui avaliações. Seja o primeiro a avaliar!</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
        {relatedProducts.length > 0 && (
            <section className="py-20 bg-gray-800/50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-black uppercase tracking-wider text-center">
                        Produtos <span className="text-red-600">Relacionados</span>
                    </h2>
                    <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {relatedProducts.map(relatedProduct => (
                        <ProductCard key={relatedProduct.id} product={relatedProduct} />
                        ))}
                    </div>
                </div>
            </section>
        )}
    </div>
  );
};

export default ProductDetail;