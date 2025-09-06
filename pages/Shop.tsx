import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import PageHeader from '../components/PageHeader';
import { useProducts } from '../context/ProductContext';
import { Input } from '../components/Input';
import SkeletonCard from '../components/SkeletonCard';
import { PRODUCT_CATEGORIES, Product } from '../types';

const categories = ['Todas', ...PRODUCT_CATEGORIES];

const getAverageRating = (product: Product) => {
    if (!product.reviews || product.reviews.length === 0) return 0;
    const total = product.reviews.reduce((sum, review) => sum + review.rating, 0);
    return total / product.reviews.length;
};

const Shop: React.FC = () => {
  const location = useLocation();
  const { products } = useProducts();
  
  const getCategoryFromURL = () => {
    const params = new URLSearchParams(location.search);
    const category = params.get('category');
    return categories.includes(category || '') ? category : 'Todas';
  };

  const [activeCategory, setActiveCategory] = useState(getCategoryFromURL);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('rating-desc');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const newCategory = getCategoryFromURL();
    setActiveCategory(newCategory);
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 500); // Simulate loading
    return () => clearTimeout(timer);
  }, [location.search, products]);
  
  const handleFilterChange = () => {
      setIsLoading(true);
      const timer = setTimeout(() => setIsLoading(false), 500);
      return () => clearTimeout(timer);
  }

  useEffect(() => {
    handleFilterChange();
  }, [searchTerm, sortOrder, activeCategory]);


  const filteredProducts = useMemo(() => {
    let currentProducts = products;

    if (activeCategory !== 'Todas') {
      currentProducts = currentProducts.filter(product => product.category === activeCategory);
    }
    
    if (searchTerm) {
        currentProducts = currentProducts.filter(product => product.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    let sortedProducts = [...currentProducts];

    switch(sortOrder){
        case 'price-asc':
            sortedProducts.sort((a,b) => a.price - b.price);
            break;
        case 'price-desc':
            sortedProducts.sort((a,b) => b.price - a.price);
            break;
        case 'name-asc':
            sortedProducts.sort((a,b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            sortedProducts.sort((a,b) => b.name.localeCompare(a.name));
            break;
        case 'rating-desc':
            sortedProducts.sort((a, b) => {
                if (b.reviews.length !== a.reviews.length) {
                    return b.reviews.length - a.reviews.length;
                }
                const avgA = getAverageRating(a);
                const avgB = getAverageRating(b);
                return avgB - avgA;
            });
            break;
        default:
            // Fallback sort by ID
            sortedProducts.sort((a,b) => a.id - b.id);
            break;
    }

    return sortedProducts;
  }, [activeCategory, searchTerm, sortOrder, products]);

  return (
    <div className="animate-fade-in">
      <PageHeader 
        title={<>Nossos <span className="text-red-600">Produtos</span></>}
        subtitle="Encontre tudo que você precisa para elevar seu treino a um novo patamar."
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row justify-center items-center flex-wrap gap-2 md:gap-4 mb-8">
            {categories.map(category => (
                <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`font-bold uppercase text-xs md:text-sm py-2 px-4 transition-colors duration-300 ${
                        activeCategory === category 
                        ? 'bg-red-600 text-white' 
                        : 'bg-gray-800 text-gray-300 hover:bg-red-600/50'
                    }`}
                >
                    {category}
                </button>
            ))}
        </div>

        <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Input 
                label="Buscar Produto"
                type="text"
                placeholder="Ex: Whey Protein..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div>
                 <label htmlFor="sort" className="block text-sm font-bold uppercase tracking-wider mb-2">Ordenar Por</label>
                 <select 
                    id="sort"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    className="w-full bg-gray-700 border-2 border-gray-600 focus:border-red-600 focus:ring-0 text-white p-3 transition-colors"
                 >
                    <option value="rating-desc">Mais Avaliados</option>
                    <option value="price-asc">Preço: Menor para Maior</option>
                    <option value="price-desc">Preço: Maior para Menor</option>
                    <option value="name-asc">Nome: A-Z</option>
                    <option value="name-desc">Nome: Z-A</option>
                 </select>
            </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {isLoading ? (
            Array.from({ length: 8 }).map((_, index) => <SkeletonCard key={index} />)
          ) : filteredProducts.length > 0 ? (
            filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} style={{ animationDelay: `${index * 100}ms` }} />
            ))
          ) : (
            <div className="col-span-full text-center py-16">
              <h3 className="text-2xl font-bold">Nenhum produto encontrado</h3>
              <p className="text-gray-400 mt-2">Tente ajustar seus filtros ou termo de busca.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;