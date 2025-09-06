import React from 'react';

const Logo: React.FC = () => {
  return (
    <div className="flex items-center gap-3" title="BNC Suplementos">
      <img 
        src="https://i.imgur.com/ZfcKHyg.png" 
        alt="BNC Suplementos Logo" 
        className="h-12"
      />
      <div className="flex flex-col leading-tight">
        <span className="text-xl font-black tracking-widest text-white">BNC</span>
        <span className="text-base font-bold tracking-wider text-gray-200">SUPLEMENTOS</span>
      </div>
    </div>
  );
};

export default Logo;