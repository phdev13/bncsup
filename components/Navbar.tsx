import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import Logo from './Logo';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { ShoppingCartIcon, Bars3Icon, XMarkIcon, HeartIcon, UserCircleIcon } from './icons';

interface NavbarProps {
    onCartClick: () => void;
}

const NavItem: React.FC<{ to: string, children: React.ReactNode, onClick?: () => void }> = ({ to, children, onClick }) => (
    <NavLink 
      to={to} 
      className={({ isActive }) => 
        `relative uppercase font-bold tracking-widest text-sm transition-colors duration-300 group ${isActive ? 'text-red-600' : 'text-white hover:text-red-500'}`
      }
      onClick={onClick}
    >
        {children}
        <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out ${location.pathname === to ? 'scale-x-100' : ''}`}></span>
    </NavLink>
);

const Navbar: React.FC<NavbarProps> = ({ onCartClick }) => {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { isAuthenticated } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="bg-black/80 backdrop-blur-sm sticky top-0 z-40 w-full shadow-lg shadow-black/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" onClick={closeMenu}>
            <Logo />
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
              <NavItem to="/">Home</NavItem>
              <NavItem to="/shop">Shop</NavItem>
              <NavItem to="/about">About</NavItem>
              <NavItem to="/contact">Contact</NavItem>
          </nav>

          <div className="flex items-center space-x-4">
            <Link
              to={isAuthenticated ? "/admin" : "/login"}
              className="relative text-white hover:text-red-500 transition-colors duration-300 p-2"
              aria-label="Admin area"
            >
              <UserCircleIcon className="h-7 w-7" />
            </Link>
            
            <Link
              to="/wishlist"
              className="relative text-white hover:text-red-500 transition-colors duration-300 p-2"
              aria-label="Open wishlist"
            >
              <HeartIcon className="h-7 w-7" />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-red-600 text-white text-xs font-bold flex items-center justify-center transform translate-x-1/3 -translate-y-1/3">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              onClick={onCartClick}
              className="relative text-white hover:text-red-500 transition-colors duration-300 p-2"
              aria-label="Open cart"
            >
              <ShoppingCartIcon className="h-7 w-7" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-red-600 text-white text-xs font-bold flex items-center justify-center transform translate-x-1/3 -translate-y-1/3 animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            <div className="md:hidden">
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white p-2">
                    {isMenuOpen ? <XMarkIcon className="h-7 w-7"/> : <Bars3Icon className="h-7 w-7"/>}
                </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black absolute w-full top-20 left-0 py-4 shadow-xl">
          <nav className="flex flex-col items-center space-y-4">
              <NavItem to="/" onClick={closeMenu}>Home</NavItem>
              <NavItem to="/shop" onClick={closeMenu}>Shop</NavItem>
              <NavItem to="/about" onClick={closeMenu}>About</NavItem>
              <NavItem to="/contact" onClick={closeMenu}>Contact</NavItem>
              <NavItem to="/wishlist" onClick={closeMenu}>Wishlist</NavItem>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;