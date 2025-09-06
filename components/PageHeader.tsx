import React from 'react';

interface PageHeaderProps {
    title: React.ReactNode;
    subtitle?: string;
    backgroundImageUrl?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, backgroundImageUrl }) => {
    const bgStyle = backgroundImageUrl ? { backgroundImage: `url('${backgroundImageUrl}')` } : {};
    return (
        <section
            className={`py-20 flex items-center justify-center text-center bg-cover bg-center ${!backgroundImageUrl && 'bg-gray-800 border-b-4 border-red-600'}`}
            style={bgStyle}
        >
            <div className={`w-full h-full flex flex-col items-center justify-center p-4 ${backgroundImageUrl ? 'bg-black/70 py-28' : ''}`}>
                <h1 className="text-4xl md:text-5xl font-black uppercase tracking-wider">{title}</h1>
                {subtitle && <p className="mt-2 text-gray-400 max-w-xl mx-auto">{subtitle}</p>}
            </div>
        </section>
    );
}

export default PageHeader;