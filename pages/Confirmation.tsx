import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircleIcon } from '../components/icons';
import Button from '../components/Button';

const Confirmation: React.FC = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 flex items-center justify-center animate-fade-in">
      <div className="bg-gray-800 p-12 text-center max-w-2xl w-full">
        <CheckCircleIcon className="h-24 w-24 text-green-500 mx-auto mb-6" />
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-wider text-white">
          Pedido Finalizado com <span className="text-red-600">Sucesso!</span>
        </h1>
        <p className="mt-4 text-gray-300 text-lg">
            Obrigado por comprar com a BNC Suplementos. Seu pedido já está sendo preparado para o envio.
        </p>
        <Link to="/" className="mt-10 inline-block">
          <Button className="text-lg py-4 px-10">
            Voltar à Home
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default Confirmation;