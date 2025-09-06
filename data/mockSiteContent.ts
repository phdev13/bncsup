import type { SiteContent } from '../types';

export const mockSiteContent: SiteContent = {
  home: {
    hero: {
      titleLine1: 'Forjado no Ferro.',
      titleLine2: 'Construído para',
      highlightedWord: 'Resultados',
      subtitle: 'Suplementos de alta performance para quem não aceita nada menos que o extremo.',
      buttonText: 'Ver Produtos',
      backgroundImageUrl: 'https://picsum.photos/seed/gym/1920/1080'
    },
    features: [
      { title: 'Resultados Extremos', description: 'Fórmulas concentradas para performance máxima e ganhos reais.' },
      { title: 'Fórmulas Potentes', description: 'Ingredientes puros e da mais alta qualidade, sem aditivos desnecessários.' },
      { title: 'Qualidade Comprovada', description: 'Transparência total e confiança em cada produto que você consome.' }
    ],
    categories: [
        { name: 'Proteínas', imageUrl: 'https://picsum.photos/seed/cat_protein/400/400' },
        { name: 'Energia', imageUrl: 'https://picsum.photos/seed/cat_energy/400/400' },
        { name: 'Aminoácidos', imageUrl: 'https://picsum.photos/seed/cat_amino/400/400' },
        { name: 'Vitaminas', imageUrl: 'https://picsum.photos/seed/cat_vitamin/400/400' },
    ]
  },
  about: {
    header: {
        title: 'Forjados no',
        highlightedWord: 'Ferro',
        backgroundImageUrl: 'https://picsum.photos/seed/about/1200/400',
    },
    mission: {
        title: 'Nossa',
        highlightedWord: 'Missão',
        text: 'A BNC Suplementos nasceu da paixão pelo treino hardcore e da busca incessante por resultados. Não somos apenas uma marca; somos um estilo de vida forjado na disciplina. Nossa missão é fornecer suplementos da mais alta qualidade, com fórmulas potentes e transparentes, para atletas que levam seus objetivos a sério e buscam destravar seu verdadeiro potencial.',
        imageUrl: 'https://picsum.photos/seed/mission/600/400',
    },
    pillars: {
        title: 'Nossos',
        highlightedWord: 'Pilares',
        items: [
            { title: 'Qualidade Inegociável', description: 'Utilizamos apenas as melhores matérias-primas, garantindo pureza e eficácia em cada pote.' },
            { title: 'Transparência Total', description: 'Rótulos claros e sem mistérios. Você sabe exatamente o que está consumindo para otimizar seus ganhos.' },
            { title: 'Compromisso com Resultados', description: 'Nossos produtos são desenvolvidos para entregar performance, força e recuperação de verdade.' },
        ],
    },
    squad: {
        title: 'Faça Parte do',
        highlightedWord: 'Esquadrão',
        text: 'Mais do que clientes, construímos uma comunidade. Valorizamos a cultura do fisiculturismo, o respeito mútuo e a dedicação incansável que nos une dentro e fora da academia. Junte-se a nós e eleve seu patamar.',
        imageUrl: 'https://picsum.photos/seed/joinus/600/400',
    }
  },
  contact: {
      header: {
          title: 'Entre em',
          highlightedWord: 'Contato',
          subtitle: 'Tem alguma dúvida, sugestão ou parceria? Fale conosco.',
      },
      info: {
          address: 'Rua da Força, 123, Bairro Monstro, São Paulo - SP, Brasil',
          email: 'contato@bncsuplementos.com.br',
          hours: 'Seg-Sex, 9h às 18h',
      },
      socials: {
          instagram: 'https://www.instagram.com',
          facebook: 'https://www.facebook.com',
          youtube: 'https://www.youtube.com',
      }
  }
};