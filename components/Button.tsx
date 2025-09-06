import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary';
};

const Button: React.FC<ButtonProps> = ({ children, className = '', variant = 'primary', ...props }) => {
  const baseStyles = 'font-bold uppercase square transition-all duration-300 transform active:scale-95 text-center inline-block py-3 px-6 text-sm disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantStyles = {
    primary: 'bg-red-600 text-white hover:bg-red-700 hover:scale-105 hover-glow',
    secondary: 'border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white',
  };

  return (
    <button className={`${baseStyles} ${variantStyles[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;