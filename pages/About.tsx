import React from 'react';
import PageHeader from '../components/PageHeader';
import { useSiteContent } from '../context/SiteContentContext';

const About: React.FC = () => {
  const { content, loading } = useSiteContent();

  if (loading || !content) {
    return <div>Carregando...</div>; // TODO: Add a proper loader
  }

  const { about } = content;

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={<>{about.header.title} <span className="text-red-600">{about.header.highlightedWord}</span></>}
        backgroundImageUrl={about.header.backgroundImageUrl}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-5xl mx-auto space-y-16">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl font-black uppercase text-white mb-4">{about.mission.title} <span className="text-red-600">{about.mission.highlightedWord}</span></h2>
                    <p className="text-gray-300 leading-relaxed">
                        {about.mission.text}
                    </p>
                </div>
                <img src={about.mission.imageUrl} alt="Atleta treinando" className="rounded-lg shadow-lg"/>
            </div>

            <div className="bg-gray-800 p-10">
                <h2 className="text-3xl font-black uppercase text-white mb-6 text-center">{about.pillars.title} <span className="text-red-600">{about.pillars.highlightedWord}</span></h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    {about.pillars.items.map((pillar, index) => (
                         <div key={index}>
                            <h3 className="text-xl font-bold uppercase text-red-500">{pillar.title}</h3>
                            <p className="mt-2 text-gray-400">{pillar.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                 <img src={about.squad.imageUrl} alt="Comunidade BNC" className="rounded-lg shadow-lg md:order-2"/>
                <div className="md:order-1">
                    <h2 className="text-3xl font-black uppercase text-white mb-4">{about.squad.title} <span className="text-red-600">{about.squad.highlightedWord}</span></h2>
                    <p className="text-gray-300 leading-relaxed">
                        {about.squad.text}
                    </p>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};

export default About;