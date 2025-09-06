
import React from 'react';
import LegalPageLayout from '../components/LegalPageLayout';

const CookiePolicy: React.FC = () => {
  return (
    <LegalPageLayout title="Política de Cookies">
      <h2>O Que São Cookies</h2>
      <p>
        Como é prática comum em quase todos os sites profissionais, este site usa cookies, que são pequenos arquivos baixados no seu computador, para melhorar sua experiência. Esta página descreve quais informações eles coletam, como as usamos e por que às vezes precisamos armazenar esses cookies. Também compartilharemos como você pode impedir que esses cookies sejam armazenados, no entanto, isso pode fazer o downgrade ou 'quebrar' certos elementos da funcionalidade do site.
      </p>
      <h2>Como Usamos os Cookies</h2>
      <p>
        Utilizamos cookies por vários motivos, detalhados abaixo. Infelizmente, na maioria dos casos, não existem opções padrão da indústria para desativar os cookies sem desativar completamente a funcionalidade e os recursos que eles adicionam a este site. É recomendável que você deixe todos os cookies se não tiver certeza se precisa ou não deles, caso sejam usados para fornecer um serviço que você usa.
      </p>
      <h2>Desativar Cookies</h2>
      <p>
        Você pode impedir a configuração de cookies ajustando as configurações do seu navegador (consulte a Ajuda do seu navegador para saber como fazer isso). Esteja ciente de que a desativação de cookies afetará a funcionalidade deste e de muitos outros sites que você visita. A desativação de cookies geralmente resultará na desativação de certas funcionalidades e recursos deste site. Portanto, é recomendável que você não desative os cookies.
      </p>
      <h2>Cookies que Definimos</h2>
      <ul>
        <li>
          <strong>Cookies relacionados a contas:</strong> Se você criar uma conta conosco, usaremos cookies para o gerenciamento do processo de inscrição e administração geral. Esses cookies geralmente serão excluídos quando você sair, no entanto, em alguns casos, eles podem permanecer para lembrar as preferências do seu site ao sair.
        </li>
        <li>
          <strong>Cookies relacionados ao login:</strong> Utilizamos cookies quando você está logado, para que possamos lembrar dessa ação. Isso evita que você precise fazer login sempre que visitar uma nova página.
        </li>
        <li>
          <strong>Cookies relacionados a pedidos:</strong> Este site oferece facilidades de comércio eletrônico ou pagamento e alguns cookies são essenciais para garantir que seu pedido seja lembrado entre as páginas, para que possamos processá-lo adequadamente.
        </li>
      </ul>
    </LegalPageLayout>
  );
};

export default CookiePolicy;
