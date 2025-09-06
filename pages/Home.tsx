import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Button from '../components/Button';
import { useProducts } from '../context/ProductContext';
import { useSiteContent } from '../context/SiteContentContext';
import { DumbbellIcon, MoleculeIcon, BadgeCheckIcon } from '../components/icons';
import type { FeaturedReview, Product } from '../types';
import ReviewHighlightCard from '../components/ReviewHighlightCard';

const Home: React.FC = () => {
  const { products } = useProducts();
  const { content, loading } = useSiteContent();

  const getAverageRating = (product: Product) => {
    if (!product.reviews || product.reviews.length === 0) return 0;
    const total = product.reviews.reduce((sum: any, review: any) => sum + review.rating, 0);
    return total / product.reviews.length;
  };
  
  const bestRatedProducts = useMemo(() => {
    return [...products]
      .sort((a, b) => {
        // Primary sort: number of reviews (descending)
        if (b.reviews.length !== a.reviews.length) {
          return b.reviews.length - a.reviews.length;
        }
        // Secondary sort (tie-breaker): average rating (descending)
        const avgA = getAverageRating(a);
        const avgB = getAverageRating(b);
        return avgB - avgA;
      })
      .slice(0, 4);
  }, [products]);

  const recentReviews: FeaturedReview[] = useMemo(() => {
    const allReviews: FeaturedReview[] = products.flatMap(p => p.reviews.map(r => ({ ...r, product: p })));
    // Sort by review id (newest first)
    return allReviews.sort((a, b) => b.id - a.id).slice(0, 3);
  }, [products]);

  if (loading || !content) {
    return <div>Carregando...</div>; // TODO: Add a proper loader
  }

  const { home } = content;

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[70vh] md:h-[90vh] flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-black/70 z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center animate-subtle-zoom"
          style={{backgroundImage: `url('${home.hero.backgroundImageUrl}')`}}
        ></div>
        <div className="relative z-20 p-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-widest leading-tight text-shadow-lg">
            {home.hero.titleLine1} <br/> {home.hero.titleLine2} <span className="text-red-600">{home.hero.highlightedWord}</span>.
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-300">
            {home.hero.subtitle}
          </p>
          <Link to="/shop" className="mt-8 inline-block">
            <Button className="text-lg py-4 px-10 hover-glow">
              {home.hero.buttonText}
            </Button>
          </Link>
        </div>
      </section>

      {/* Why BNC Section */}
      <section className="py-20 bg-gray-900">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
                  <div className="flex flex-col items-center">
                      <div className="bg-red-600/10 border-2 border-red-600 p-4 inline-block">
                          <DumbbellIcon className="h-10 w-10 text-red-500" />
                      </div>
                      <h3 className="mt-4 text-2xl font-black uppercase">{home.features[0].title}</h3>
                      <p className="mt-2 text-gray-400">{home.features[0].description}</p>
                  </div>
                  <div className="flex flex-col items-center">
                      <div className="bg-red-600/10 border-2 border-red-600 p-4 inline-block">
                        <MoleculeIcon className="h-10 w-10 text-red-500" />
                      </div>
                      <h3 className="mt-4 text-2xl font-black uppercase">{home.features[1].title}</h3>
                      <p className="mt-2 text-gray-400">{home.features[1].description}</p>
                  </div>
                  <div className="flex flex-col items-center">
                      <div className="bg-red-600/10 border-2 border-red-600 p-4 inline-block">
                        <BadgeCheckIcon className="h-10 w-10 text-red-500" />
                      </div>
                      <h3 className="mt-4 text-2xl font-black uppercase">{home.features[2].title}</h3>
                      <p className="mt-2 text-gray-400">{home.features[2].description}</p>
                  </div>
              </div>
          </div>
      </section>

      {/* Best Rated Products Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-wider text-center">
            Melhores <span className="text-red-600">Avaliados</span>
          </h2>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestRatedProducts.map((product, index) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                isHighlighted={index === 0 && bestRatedProducts.length > 0}
                style={{ animationDelay: `${index * 100}ms` }} 
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* Categories Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-wider text-center mb-12">Navegue por <span className="text-red-600">Categorias</span></h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                {home.categories.map(cat => (
                    <Link to={`/shop?category=${cat.name}`} key={cat.name} className="relative rounded-lg overflow-hidden group h-48 md:h-64">
                        <img src={cat.imageUrl} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
                        <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                            <h3 className="text-2xl font-black text-white uppercase tracking-wider">{cat.name}</h3>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
      </section>

       {/* Recent Reviews Section */}
       {recentReviews.length > 0 && (
         <section className="py-20 bg-black">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-wider text-center mb-12">
              A Voz do nosso <span className="text-red-600">Esquadrão</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {recentReviews.map((review) => (
                <ReviewHighlightCard key={review.id} review={review} />
              ))}
            </div>
          </div>
        </section>
       )}
    </div>
  );
};

export default Home;