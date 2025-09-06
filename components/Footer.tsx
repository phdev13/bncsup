
import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { InstagramIcon, FacebookIcon, YoutubeIcon } from './icons';
import { useSiteContent } from '../context/SiteContentContext';

const FooterLink: React.FC<{ to: string, children: React.ReactNode }> = ({ to, children }) => (
    <Link to={to} className="text-gray-400 hover:text-red-500 transition-colors text-sm">
        {children}
    </Link>
);

const SocialLink: React.FC<{ href: string, children: React.ReactNode }> = ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-500 transition-colors">
        {children}
    </a>
);

const Footer: React.FC = () => {
  const { content, loading } = useSiteContent();

  if (loading || !content) {
    return null; // or a loading skeleton
  }

  const { contact } = content;

  return (
    <footer className="bg-black border-t-2 border-red-600/50 mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start md:col-span-2">
            <Logo />
            <p className="mt-4 text-gray-400 text-sm max-w-md">
              Sua dose diária de força e performance. Fórmulas potentes para resultados extremos.
            </p>
            <div className="mt-6 flex space-x-6">
                <SocialLink href={contact.socials.instagram}><InstagramIcon className="w-6 h-6" /></SocialLink>
                <SocialLink href={contact.socials.facebook}><FacebookIcon className="w-6 h-6" /></SocialLink>
                <SocialLink href={contact.socials.youtube}><YoutubeIcon className="w-6 h-6" /></SocialLink>
            </div>
          </div>
          
          <div className="flex flex-col items-center md:items-start">
            <h3 className="uppercase font-bold tracking-widest text-white">Institucional</h3>
            <div className="mt-4 flex flex-col space-y-2 items-center md:items-start">
                <FooterLink to="/about">Sobre Nós</FooterLink>
                <FooterLink to="/contact">Contato</FooterLink>
                <FooterLink to="/shop">Loja</FooterLink>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h3 className="uppercase font-bold tracking-widest text-white">Políticas</h3>
            <div className="mt-4 flex flex-col space-y-2 items-center md:items-start">
                <FooterLink to="/privacy-policy">Privacidade</FooterLink>
                <FooterLink to="/terms-of-use">Termos de Uso</FooterLink>
                <FooterLink to="/return-policy">Trocas e Devoluções</FooterLink>
                <FooterLink to="/cookie-policy">Cookies</FooterLink>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-xs">
          <p>&copy; {new Date().getFullYear()} BNC Suplementos. Todos os direitos reservados.</p>
          <p className="mt-1">
            Este é um site fictício para fins de portfólio. 
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;