
import React from 'react';
import LegalPageLayout from '../components/LegalPageLayout';

const ReturnPolicy: React.FC = () => {
  return (
    <LegalPageLayout title="Política de Troca e Devolução">
      <h2>1. Condições Gerais</h2>
      <p>
        Todas as ocorrências que envolvam troca ou devolução devem ser feitas no prazo de até 7 (sete) dias, a contar da data de entrega, e devem ser comunicadas ao nosso setor de atendimento ao cliente.
      </p>
      <h2>2. Quando recusar o produto</h2>
      <p>Os produtos são enviados ao cliente exatamente como nos foram entregues pelo fabricante. Se ocorrer qualquer das hipóteses abaixo, recuse o recebimento e escreva o motivo da recusa no verso do Danfe:</p>
      <ul>
        <li>Embalagem aberta ou avariada;</li>
        <li>Produto avariado;</li>
        <li>Produto em desacordo com o pedido;</li>
        <li>Falta de acessórios.</li>
      </ul>
      <p>Se, ainda assim, você aceitar o produto, por favor, entre em contato com o setor de atendimento ao cliente em até 72 horas.</p>
      <h2>3. Troca ou Cancelamento da Compra</h2>
      <p>
        A devolução de qualquer produto só pode ser feita no prazo de até 7 (sete) dias, a contar da data de entrega. Nesse período, se o produto apresentar defeito, ou se você não estiver satisfeito(a) com a compra, comunique nosso setor de atendimento ao cliente e solicite a troca.
      </p>
      <p>Para trocar um produto, as seguintes condições deverão ser observadas:</p>
      <ul>
        <li>O produto deverá ser encaminhado na embalagem original, sem indícios de uso, sem violação do lacre original do fabricante, acompanhado do DANFE (Documento Auxiliar da Nota Fiscal Eletrônica), do manual e todos os seus acessórios.</li>
      </ul>
      <h2>4. Prazo para Resolução da Troca</h2>
      <p>
        A BNC Suplementos tem até 30 (trinta) dias corridos, contados a partir da data do recebimento do produto em seu Centro de Distribuição, para verificar se a solicitação preenche os requisitos da Política de Trocas e Devoluções. Em caso afirmativo, enviará outro produto ao cliente.
      </p>
    </LegalPageLayout>
  );
};

export default ReturnPolicy;
