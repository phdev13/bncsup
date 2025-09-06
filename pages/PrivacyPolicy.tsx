
import React from 'react';
import LegalPageLayout from '../components/LegalPageLayout';

const PrivacyPolicy: React.FC = () => {
  return (
    <LegalPageLayout title="Política de Privacidade">
      <p>
        Esta página informa sobre nossas políticas em relação à coleta, uso e divulgação de dados pessoais quando você usa nosso Serviço e as escolhas que você associou a esses dados. Usamos seus dados para fornecer e melhorar o Serviço. Ao usar o Serviço, você concorda com a coleta e uso de informações de acordo com esta política.
      </p>
      <h2>Coleta e Uso de Informações</h2>
      <p>
        Coletamos vários tipos diferentes de informações para diversos fins, para fornecer e melhorar nosso Serviço para você.
      </p>
      <h3>Tipos de Dados Coletados</h3>
      <h4>Dados Pessoais</h4>
      <p>
        Ao usar nosso Serviço, podemos pedir que você nos forneça certas informações de identificação pessoal que podem ser usadas para contatá-lo ou identificá-lo ("Dados Pessoais"). As informações de identificação pessoal podem incluir, mas não se limitam a:
      </p>
      <ul>
        <li>Endereço de e-mail</li>
        <li>Nome e sobrenome</li>
        <li>Cookies e Dados de Uso</li>
      </ul>
      <h2>Uso de Dados</h2>
      <p>
        A BNC Suplementos usa os dados coletados para diversos fins:
      </p>
      <ul>
        <li>Para fornecer e manter nosso Serviço</li>
        <li>Para notificá-lo sobre alterações em nosso Serviço</li>
        <li>Para permitir que você participe de recursos interativos de nosso Serviço quando você optar por fazê-lo</li>
        <li>Para fornecer suporte ao cliente</li>
      </ul>
      <h2>Segurança dos Dados</h2>
      <p>
        A segurança dos seus dados é importante para nós, mas lembre-se que nenhum método de transmissão pela Internet ou método de armazenamento eletrônico é 100% seguro. Embora nos esforcemos para usar meios comercialmente aceitáveis para proteger seus Dados Pessoais, não podemos garantir sua segurança absoluta.
      </p>
    </LegalPageLayout>
  );
};

export default PrivacyPolicy;
