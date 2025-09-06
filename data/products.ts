import type { Product } from '../types';

export const mockProducts: Product[] = [
  {
    id: 1,
    name: 'WHEY PROTEIN ISOLATE',
    description: 'Proteína de alta performance para ganhos máximos.',
    longDescription: 'Nosso Whey Protein Isolado é a escolha perfeita para atletas que buscam o máximo de pureza e performance. Com 25g de proteína por dose, zero gordura e baixo carboidrato, ele acelera a recuperação muscular e apoia o crescimento de massa magra. Ideal para o pós-treino ou como complemento proteico em sua dieta.',
    price: 249.90,
    images: [
      'https://picsum.photos/seed/whey/800/800',
      'https://picsum.photos/seed/whey_2/800/800',
      'https://picsum.photos/seed/whey_3/800/800',
    ],
    category: 'Proteínas',
    badge: 'Mais Vendido',
    // FIX: Added missing 'reviews' property.
    reviews: []
  },
  {
    id: 2,
    name: 'CREATINA MONOHIDRATADA',
    description: 'Força e explosão para treinos intensos.',
    longDescription: 'Aumente sua força, potência e resistência com nossa Creatina Monohidratada 100% pura. Essencial para treinos de alta intensidade, ela auxilia na ressíntese de ATP, a principal fonte de energia celular, permitindo que você treine mais pesado e por mais tempo.',
    price: 89.90,
    images: [
      'https://picsum.photos/seed/creatine/800/800',
      'https://picsum.photos/seed/creatine_2/800/800',
    ],
    category: 'Energia',
    badge: 'Mais Vendido',
    // FIX: Added missing 'reviews' property.
    reviews: []
  },
  {
    id: 3,
    name: 'BCAA 2:1:1',
    description: 'Recuperação muscular e redução da fadiga.',
    longDescription: 'Com a proporção ideal de 2:1:1 de Leucina, Isoleucina e Valina, nosso BCAA é fundamental para a recuperação muscular. Reduz a dor muscular pós-treino, previne o catabolismo e fornece energia para os músculos durante a atividade física.',
    price: 69.90,
    images: ['https://picsum.photos/seed/bcaa/800/800'],
    category: 'Aminoácidos',
    // FIX: Added missing 'reviews' property.
    reviews: []
  },
  {
    id: 4,
    name: 'PRÉ-TREINO INSANE',
    description: 'Foco, energia e pump para destruir no treino.',
    longDescription: 'Prepare-se para o treino mais insano da sua vida. Nossa fórmula exclusiva combina estimulantes, vasodilatadores e componentes para foco mental, garantindo energia explosiva, vascularização extrema e concentração total do início ao fim do seu treino.',
    price: 129.90,
    images: [
      'https://picsum.photos/seed/preworkout/800/800',
      'https://picsum.photos/seed/preworkout_2/800/800',
    ],
    category: 'Energia',
    badge: 'Novo Lançamento',
    // FIX: Added missing 'reviews' property.
    reviews: []
  },
  {
    id: 5,
    name: 'MULTIVITAMÍNICO A-Z',
    description: 'Suporte completo para saúde e imunidade.',
    longDescription: 'Garanta que seu corpo tenha todas as ferramentas necessárias para funcionar no seu máximo potencial. Nosso Multivitamínico A-Z oferece um espectro completo de vitaminas e minerais essenciais para fortalecer o sistema imunológico, melhorar a saúde geral e apoiar o desempenho atlético.',
    price: 59.90,
    images: ['https://picsum.photos/seed/multivitamin/800/800'],
    category: 'Vitaminas',
    // FIX: Added missing 'reviews' property.
    reviews: []
  },
  {
    id: 6,
    name: 'GLUTAMINA MICRONIZADA',
    description: 'Reforço para o sistema imunológico e saúde intestinal.',
    longDescription: 'A Glutamina é o aminoácido mais abundante no corpo e é crucial para a recuperação e para o sistema imunológico. Nossa fórmula micronizada garante máxima absorção, auxiliando na saúde intestinal e fortalecendo as defesas do corpo contra o estresse do treino intenso.',
    price: 79.90,
    images: ['https://picsum.photos/seed/glutamine/800/800'],
    category: 'Aminoácidos',
    // FIX: Added missing 'reviews' property.
    reviews: []
  },
   {
    id: 7,
    name: 'HIPERCALÓRICO MASS',
    description: 'Ganho de peso e massa muscular de forma brutal.',
    longDescription: 'Desenvolvido para quem tem dificuldade em ganhar peso, nosso Hipercalórico Mass Gainer fornece uma bomba de calorias de alta qualidade, combinando carboidratos complexos e proteínas de alto valor biológico para apoiar o ganho de massa muscular de forma eficaz.',
    price: 159.90,
    images: ['https://picsum.photos/seed/massgainer/800/800'],
    category: 'Hipercalóricos',
    badge: 'Novo Lançamento',
    // FIX: Added missing 'reviews' property.
    reviews: []
  },
  {
    id: 8,
    name: 'TERMOGÊNICO FIRE',
    description: 'Acelere seu metabolismo e queime gordura.',
    longDescription: 'Acenda o fogo do seu metabolismo com o Termogênico Fire. Uma poderosa combinação de ingredientes que aumentam a termogênese, a queima de gordura e o fornecimento de energia, ajudando você a alcançar seus objetivos de definição muscular e perda de peso.',
    price: 119.90,
    images: ['https://picsum.photos/seed/thermo/800/800'],
    category: 'Termogênicos',
    // FIX: Added missing 'reviews' property.
    reviews: []
  }
];