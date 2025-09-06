
import React from 'react';
import LegalPageLayout from '../components/LegalPageLayout';

const TermsOfUse: React.FC = () => {
  return (
    <LegalPageLayout title="Termos de Uso">
      <h2>1. Acordo com os Termos</h2>
      <p>
        Ao acessar este site, presumimos que você aceita estes termos e condições na íntegra. Não continue a usar o site da BNC Suplementos se você não aceitar todos os termos e condições declarados nesta página.
      </p>
      <h2>2. Licença</h2>
      <p>
        Salvo indicação em contrário, a BNC Suplementos e/ou seus licenciadores detêm os direitos de propriedade intelectual de todo o material no site. Todos os direitos de propriedade intelectual são reservados. Você pode visualizar e/ou imprimir páginas de https://bncsuplementos.com.br para seu uso pessoal, sujeito às restrições estabelecidas nestes termos e condições.
      </p>
      <p>Você não deve:</p>
      <ul>
        <li>Republicar material de https://bncsuplementos.com.br</li>
        <li>Vender, alugar ou sub-licenciar material de https://bncsuplementos.com.br</li>
        <li>Reproduzir, duplicar ou copiar material de https://bncsuplementos.com.br</li>
      </ul>
      <h2>3. Conteúdo do Usuário</h2>
      <p>
        Nestes Termos de Uso do Site, "seu conteúdo de usuário" significa material (incluindo, sem limitação, texto, imagens, material de áudio, material de vídeo e material audiovisual) que você envia a este site, para qualquer finalidade.
      </p>
      <h2>4. Limitação de responsabilidade</h2>
      <p>
        Em nenhuma circunstância a BNC Suplementos, nem qualquer um de seus diretores, conselheiros e funcionários, será responsável por qualquer coisa decorrente ou de alguma forma relacionada ao seu uso deste site, quer tal responsabilidade esteja sob contrato, ato ilícito ou de outra forma.
      </p>
    </LegalPageLayout>
  );
};

export default TermsOfUse;
