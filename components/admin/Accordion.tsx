import React, { useState } from 'react';
import { ChevronDownIcon } from '../icons';

interface AccordionProps {
  // FIX: Changed type from string to React.ReactNode to allow JSX in title.
  title: React.ReactNode;
  children: React.ReactNode;
  isOpenDefault?: boolean;
}

const Accordion: React.FC<AccordionProps> = ({ title, children, isOpenDefault = false }) => {
  const [isOpen, setIsOpen] = useState(isOpenDefault);

  return (
    <div className="border border-gray-700/50 rounded-lg overflow-hidden">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-4 bg-gray-800 hover:bg-gray-700/50 transition-colors"
      >
        <h3 className="text-lg font-bold uppercase tracking-wider text-white w-full">{title}</h3>
        <ChevronDownIcon className={`w-6 h-6 transition-transform flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && <div className="border-t border-gray-700/50">{children}</div>}
    </div>
  );
};

export default Accordion;