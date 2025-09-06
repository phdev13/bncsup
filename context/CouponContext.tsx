import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Coupon } from '../types';

// Mock data
const mockCoupons: Coupon[] = [
    { id: 1, code: 'BNC10', discountPercent: 10, isActive: true },
    { id: 2, code: 'FORJADO20', discountPercent: 20, isActive: true },
    { id: 3, code: 'OFF5', discountPercent: 5, isActive: false },
];

interface CouponContextType {
  coupons: Coupon[];
  addCoupon: (couponData: Omit<Coupon, 'id'>) => void;
  updateCoupon: (couponData: Coupon) => void;
  deleteCoupon: (couponId: number) => void;
  getCouponById: (couponId: number) => Coupon | undefined;
  validateCoupon: (code: string) => Coupon | null;
}

const CouponContext = createContext<CouponContextType | undefined>(undefined);

export const useCoupons = () => {
  const context = useContext(CouponContext);
  if (!context) throw new Error('useCoupons must be used within a CouponProvider');
  return context;
};

const BNC_COUPONS_KEY = 'bnc-coupons';

export const CouponProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    try {
      const item = window.localStorage.getItem(BNC_COUPONS_KEY);
      if (item) return JSON.parse(item);
      window.localStorage.setItem(BNC_COUPONS_KEY, JSON.stringify(mockCoupons));
      return mockCoupons;
    } catch (error) {
      console.error(error);
      return mockCoupons;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(BNC_COUPONS_KEY, JSON.stringify(coupons));
    } catch (error) {
      console.error(error);
    }
  }, [coupons]);

  const addCoupon = (couponData: Omit<Coupon, 'id'>) => {
    setCoupons(prev => [...prev, { ...couponData, id: Date.now() }]);
  };

  const updateCoupon = (updatedCoupon: Coupon) => {
    setCoupons(prev => prev.map(c => c.id === updatedCoupon.id ? updatedCoupon : c));
  };

  const deleteCoupon = (couponId: number) => {
    setCoupons(prev => prev.filter(c => c.id !== couponId));
  };

  const getCouponById = (couponId: number) => {
    return coupons.find(c => c.id === couponId);
  };

  const validateCoupon = (code: string): Coupon | null => {
    const coupon = coupons.find(c => c.code.toUpperCase() === code.toUpperCase() && c.isActive);
    return coupon || null;
  };

  const value = { coupons, addCoupon, updateCoupon, deleteCoupon, getCouponById, validateCoupon };

  return <CouponContext.Provider value={value}>{children}</CouponContext.Provider>;
};
