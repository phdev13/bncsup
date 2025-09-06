import type { Product } from '../types';

export const mockProducts: Product[] = [
  {
    id: 1,
    name: 'WHEY PROTEIN ISOLATE',
    description: 'Proteína de alta performance para ganhos máximos.',
    longDescription: `Nosso Whey Protein Isolado é a escolha perfeita para atletas que buscam o máximo de pureza e performance.

BENEFÍCIOS:
• 25g de proteína por dose para máxima síntese proteica.
• Zero gordura e baixo carboidrato, ideal para dietas restritas.
• Acelera a recuperação muscular pós-treino.
• Apoia o crescimento e manutenção de massa magra.

COMO USAR:
Misture uma dose (scoop) em 200ml de água ou sua bebida preferida e consuma após o treino ou conforme orientação de um profissional.`,
    price: 249.90,
    images: [
      'https://picsum.photos/seed/whey/800/800',
      'https://picsum.photos/seed/whey_2/800/800',
      'https://picsum.photos/seed/whey_3/800/800',
    ],
    category: 'Proteínas',
    badge: 'Mais Vendido',
    reviews: [
        { id: 101, productId: 1, productName: 'WHEY PROTEIN ISOLATE', author: 'Monstro da Academia', rating: 5, comment: 'O melhor whey que já tomei! Sabor incrível e dissolve fácil.', date: '01/08/2024' },
        { id: 102, productId: 1, productName: 'WHEY PROTEIN ISOLATE', author: 'Fera do Supino', rating: 5, comment: 'Resultados visíveis em poucas semanas. Recomendo!', date: '02/08/2024' }
    ]
  },
  {
    id: 2,
    name: 'CREATINA MONOHIDRATADA',
    description: 'Força e explosão para treinos intensos.',
    longDescription: `Aumente sua força, potência e resistência com nossa Creatina Monohidratada 100% pura. Um suplemento essencial para quem busca performance explosiva em treinos de alta intensidade.

BENEFÍCIOS:
• Aumento significativo de força e potência muscular.
• Melhora a performance em exercícios de curta duração e alta intensidade.
• Auxilia na ressíntese de ATP, a principal fonte de energia celular.
• Promove a hidratação intracelular, resultando em maior volume muscular.

COMO USAR:
Diluir uma porção (3g) em 200ml de água ou bebida de sua preferência. Consumir uma vez ao dia.`,
    price: 89.90,
    images: [
      'https://picsum.photos/seed/creatine/800/800',
      'https://picsum.photos/seed/creatine_2/800/800',
    ],
    category: 'Energia',
    badge: 'Mais Vendido',
    reviews: [
        { id: 201, productId: 2, productName: 'CREATINA MONOHIDRATADA', author: 'Atleta Casca Grossa', rating: 5, comment: 'Aumentou minha força absurdamente.', date: '03/08/2024' },
        { id: 202, productId: 2, productName: 'CREATINA MONOHIDRATADA', author: 'Bodybuilder Raiz', rating: 4, comment: 'Boa, mas poderia dissolver um pouco melhor.', date: '04/08/2024' },
        { id: 203, productId: 2, productName: 'CREATINA MONOHIDRATADA', author: 'Marombeiro Focado', rating: 4, comment: 'Custo benefício excelente.', date: '05/08/2024' },
        { id: 204, productId: 2, productName: 'CREATINA MONOHIDRATADA', author: 'Rato de Academia', rating: 4, comment: 'Essencial para quem treina pesado.', date: '06/08/2024' },
        { id: 205, productId: 2, productName: 'CREATINA MONOHIDRATADA', author: 'Crossfiteiro', rating: 5, comment: 'Qualidade pura!', date: '11/08/2024' },
        { id: 206, productId: 2, productName: 'CREATINA MONOHIDRATADA', author: 'Veterano', rating: 4, comment: 'Sempre cumpre o que promete.', date: '12/08/2024' },
        { id: 207, productId: 2, productName: 'CREATINA MONOHIDRATADA', author: 'Iniciante', rating: 4, comment: 'Notei a diferença na primeira semana.', date: '13/08/2024' },
        { id: 208, productId: 2, productName: 'CREATINA MONOHIDRATADA', author: 'Powerlifter', rating: 4, comment: 'Muito boa, recomendo.', date: '14/08/2024' }
    ]
  },
  {
    id: 3,
    name: 'BCAA 2:1:1',
    description: 'Recuperação muscular e redução da fadiga.',
    longDescription: `Com a proporção ideal de 2:1:1 de Leucina, Isoleucina e Valina, nosso BCAA é fundamental para a recuperação muscular.

BENEFÍCIOS:
• Reduz a dor muscular pós-treino (DOMS).
• Previne o catabolismo e a quebra de massa muscular.
• Fornece energia para os músculos durante a atividade física.
• Melhora a síntese de proteínas.

COMO USAR:
Consumir uma dose antes e outra dose após o treino para melhores resultados.`,
    price: 69.90,
    images: ['https://picsum.photos/seed/bcaa/800/800'],
    category: 'Aminoácidos',
    badge: '',
    reviews: []
  },
  {
    id: 4,
    name: 'PRÉ-TREINO INSANE',
    description: 'Foco, energia e pump para destruir no treino.',
    longDescription: `Prepare-se para o treino mais insano da sua vida. Nossa fórmula exclusiva combina estimulantes, vasodilatadores e componentes para foco mental.

BENEFÍCIOS:
• Energia explosiva e disposição imediata.
• Vascularização extrema (pump).
• Foco mental aprimorado e conexão mente-músculo.
• Redução da percepção de fadiga.

COMO USAR:
Misture uma dose em 250ml de água gelada e consuma 20-30 minutos antes do treino. Não exceda a dose recomendada.`,
    price: 129.90,
    images: [
      'https://picsum.photos/seed/preworkout/800/800',
      'https://picsum.photos/seed/preworkout_2/800/800',
    ],
    category: 'Energia',
    badge: 'Novo Lançamento',
    reviews: [
        { id: 401, productId: 4, productName: 'PRÉ-TREINO INSANE', author: 'Adicto por Treino', rating: 5, comment: 'O nome faz jus, o pump é INSANO!', date: '07/08/2024' },
        { id: 402, productId: 4, productName: 'PRÉ-TREINO INSANE', author: 'Juliana Fitness', rating: 5, comment: 'Melhor pré-treino que já usei, sem dúvidas.', date: '08/08/2024' },
        { id: 403, productId: 4, productName: 'PRÉ-TREINO INSANE', author: 'Carlos Powerlifter', rating: 5, comment: 'Energia do início ao fim do treino.', date: '09/08/2024' },
        { id: 404, productId: 4, productName: 'PRÉ-TREINO INSANE', author: 'Foco Total', rating: 5, comment: 'O foco que isso dá é surreal.', date: '15/08/2024' },
        { id: 405, productId: 4, productName: 'PRÉ-TREINO INSANE', author: 'Endurance Runner', rating: 5, comment: 'Até pra corrida ajuda. Incrível!', date: '16/08/2024' }
    ]
  },
  {
    id: 5,
    name: 'MULTIVITAMÍNICO A-Z',
    description: 'Suporte completo para saúde e imunidade.',
    longDescription: `Garanta que seu corpo tenha todas as ferramentas necessárias para funcionar no seu máximo potencial. Nosso Multivitamínico A-Z oferece um espectro completo de vitaminas e minerais.

BENEFÍCIOS:
• Fortalece o sistema imunológico.
• Melhora a saúde geral e o bem-estar.
• Apoia o desempenho atlético e a recuperação.
• Combate os radicais livres com ação antioxidante.

COMO USAR:
Consumir uma cápsula ao dia, preferencialmente junto a uma refeição.`,
    price: 59.90,
    images: ['https://picsum.photos/seed/multivitamin/800/800'],
    category: 'Vitaminas',
    badge: '',
    reviews: [
        { id: 501, productId: 5, productName: 'MULTIVITAMÍNICO A-Z', author: 'Atleta Consciente', rating: 4, comment: 'Completo e com bom preço. Sinto mais disposição.', date: '10/08/2024' }
    ]
  },
  {
    id: 6,
    name: 'GLUTAMINA MICRONIZADA',
    description: 'Reforço para o sistema imunológico e saúde intestinal.',
    longDescription: `A Glutamina é o aminoácido mais abundante no corpo e é crucial para a recuperação e para o sistema imunológico. Nossa fórmula micronizada garante máxima absorção.

BENEFÍCIOS:
• Fortalece o sistema imunológico, especialmente após treinos intensos.
• Auxilia na saúde e integridade intestinal.
• Otimiza a recuperação muscular.
• Reduz o risco de overtraining.

COMO USAR:
Misture uma dose (5g) em água ou sua bebida preferida e consuma uma vez ao dia.`,
    price: 79.90,
    images: ['https://picsum.photos/seed/glutamine/800/800'],
    category: 'Aminoácidos',
    badge: '',
    reviews: []
  },
   {
    id: 7,
    name: 'HIPERCALÓRICO MASS',
    description: 'Ganho de peso e massa muscular de forma brutal.',
    longDescription: `Desenvolvido para quem tem dificuldade em ganhar peso, nosso Hipercalórico Mass Gainer fornece uma bomba de calorias de alta qualidade.

BENEFÍCIOS:
• Combina carboidratos complexos e proteínas de alto valor biológico.
• Apoia o ganho de massa muscular e peso de forma eficaz.
• Fornece energia para treinos intensos.
• Ideal para dietas de superávit calórico.

COMO USAR:
Misture a dose recomendada com água ou leite e consuma entre as refeições ou conforme sua necessidade calórica diária.`,
    price: 159.90,
    images: ['https://picsum.photos/seed/massgainer/800/800'],
    category: 'Hipercalóricos',
    badge: 'Novo Lançamento',
    reviews: []
  },
  {
    id: 8,
    name: 'TERMOGÊNICO FIRE',
    description: 'Acelere seu metabolismo e queime gordura.',
    longDescription: `Acenda o fogo do seu metabolismo com o Termogênico Fire. Uma poderosa combinação de ingredientes que aumentam a termogênese e a queima de gordura.

BENEFÍCIOS:
• Aumenta o gasto calórico e a queima de gordura.
• Fornece mais energia e disposição para o dia e para os treinos.
• Ajuda no controle do apetite.
• Auxilia na busca por definição muscular.

COMO USAR:
Consumir uma cápsula pela manhã ou 30 minutos antes do treino. Evite o consumo noturno.`,
    price: 119.90,
    images: ['https://picsum.photos/seed/thermo/800/800'],
    category: 'Termogênicos',
    badge: '',
    reviews: []
  }
];