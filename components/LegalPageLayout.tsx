
import React from 'react';

interface LegalPageLayoutProps {
  title: string;
  children: React.ReactNode;
}

const LegalPageLayout: React.FC<LegalPageLayoutProps> = ({ title, children }) => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-wider text-center mb-12">
          {title}
        </h1>
        <div className="prose prose-invert prose-lg max-w-none text-gray-300 space-y-6 
                        prose-headings:font-black prose-headings:text-white prose-headings:uppercase prose-strong:text-red-500">
          {children}
        </div>
      </div>
    </div>
  );
};

export default LegalPageLayout;
