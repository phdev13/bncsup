import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Product, Review } from '../types';
import { mockProducts } from '../data/mockProducts';

interface ProductContextType {
  products: Product[];
  addProduct: (productData: Omit<Product, 'id' | 'reviews'>) => void;
  updateProduct: (productData: Product) => void;
  deleteProduct: (productId: number) => void;
  getProductById: (productId: number) => Product | undefined;
  addReviewToProduct: (productId: number, review: Omit<Review, 'id' | 'date' | 'productName' | 'adminReply'>) => void;
  deleteReview: (productId: number, reviewId: number) => void;
  addAdminReplyToReview: (productId: number, reviewId: number, replyText: string) => void;
  getAllReviews: () => Review[];
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};

const BNC_PRODUCTS_KEY = 'bnc-products';

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const item = window.localStorage.getItem(BNC_PRODUCTS_KEY);
      if (item) {
        return JSON.parse(item);
      }
      // Seed the database if it's empty
      window.localStorage.setItem(BNC_PRODUCTS_KEY, JSON.stringify(mockProducts));
      return mockProducts;
      // FIX: Corrected malformed try-catch block which caused multiple cascading errors.
    } catch (error) {
      console.error(error);
      return mockProducts; // Fallback to mock data
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(BNC_PRODUCTS_KEY, JSON.stringify(products));
    } catch (error) {
      console.error(error);
    }
  }, [products]);

  const addProduct = (productData: Omit<Product, 'id' | 'reviews'>) => {
    setProducts(prevProducts => {
      const newProduct: Product = {
        ...productData,
        id: Date.now(), // Simple unique ID generation
        reviews: [],
      };
      return [...prevProducts, newProduct];
    });
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts(prevProducts => 
      prevProducts.map(p => p.id === updatedProduct.id ? updatedProduct : p)
    );
  };

  const deleteProduct = (productId: number) => {
    setProducts(prevProducts => prevProducts.filter(p => p.id !== productId));
  };

  const getProductById = (productId: number) => {
    return products.find(p => p.id === productId);
  };

  const addReviewToProduct = (productId: number, reviewData: Omit<Review, 'id' | 'date' | 'productName' | 'adminReply'>) => {
    setProducts(prevProducts => 
      prevProducts.map(product => {
        if (product.id === productId) {
          const newReview: Review = {
            ...reviewData,
            id: Date.now(),
            date: new Date().toLocaleDateString('pt-BR'),
            productName: product.name,
          };
          return { ...product, reviews: [...product.reviews, newReview] };
        }
        return product;
      })
    );
  };

  const deleteReview = (productId: number, reviewId: number) => {
    setProducts(prevProducts =>
      prevProducts.map(product => {
        if (product.id === productId) {
          return { ...product, reviews: product.reviews.filter(r => r.id !== reviewId) };
        }
        return product;
      })
    );
  };

  const addAdminReplyToReview = (productId: number, reviewId: number, replyText: string) => {
    setProducts(prevProducts =>
      prevProducts.map(product => {
        if (product.id === productId) {
          const updatedReviews = product.reviews.map(review => {
            if (review.id === reviewId) {
              return {
                ...review,
                adminReply: {
                  text: replyText,
                  date: new Date().toLocaleDateString('pt-BR'),
                },
              };
            }
            return review;
          });
          return { ...product, reviews: updatedReviews };
        }
        return product;
      })
    );
  };

  const getAllReviews = (): Review[] => {
    return products.flatMap(p => p.reviews);
  };

  const value = {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductById,
    addReviewToProduct,
    deleteReview,
    addAdminReplyToReview,
    getAllReviews
  };

  // FIX: Added missing return statement for the provider component.
  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
};