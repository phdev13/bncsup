import React from 'react';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import { Input, Textarea } from '../components/Input';
import { useSiteContent } from '../context/SiteContentContext';
import { InstagramIcon, FacebookIcon, YoutubeIcon } from '../components/icons';

const Contact: React.FC = () => {
  const { content, loading } = useSiteContent();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Mensagem enviada! (Funcionalidade mockada)');
  };

  if (loading || !content) {
    return <div>Carregando...</div>; // TODO: Add a proper loader
  }

  const { contact } = content;

  return (
    <div className="animate-fade-in">
        <PageHeader 
            title={<>{contact.header.title} <span className="text-red-600">{contact.header.highlightedWord}</span></>}
            subtitle={contact.header.subtitle}
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Contact Form */}
                <div className="bg-gray-800 p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <Input label="Nome" type="text" id="name" name="name" required />
                    <Input label="E-mail" type="email" id="email" name="email" required />
                    <Textarea label="Mensagem" id="message" name="message" rows={5} required />
                    <Button type="submit" className="w-full py-4">
                        Enviar Mensagem
                    </Button>
                </form>
                </div>

                {/* Contact Info */}
                <div className="space-y-6 text-gray-300">
                    <h3 className="text-2xl font-black uppercase text-white">Nossas Informações</h3>
                    <div className="space-y-4">
                        <p><strong className="text-white">Endereço:</strong> {contact.info.address}</p>
                        <p><strong className="text-white">E-mail:</strong> {contact.info.email}</p>
                        <p><strong className="text-white">Horário de Atendimento:</strong> {contact.info.hours}</p>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold uppercase text-white">Redes Sociais</h4>
                        <div className="flex space-x-4 mt-2">
                           <a href={contact.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-500 transition-colors">
                                <InstagramIcon className="w-7 h-7" />
                            </a>
                             <a href={contact.socials.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-500 transition-colors">
                                <FacebookIcon className="w-7 h-7" />
                            </a>
                            <a href={contact.socials.youtube} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-500 transition-colors">
                                <YoutubeIcon className="w-7 h-7" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Contact;