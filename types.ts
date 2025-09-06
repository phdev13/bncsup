export interface Product {
  id: number;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  images: string[];
  category: 'Proteínas' | 'Aminoácidos' | 'Energia' | 'Vitaminas' | 'Hipercalóricos' | 'Termogênicos';
  badge?: 'Mais Vendido' | 'Novo Lançamento' | '';
  reviews: Review[];
}

export interface CartItem extends Product {
  quantity: number;
}

export type WishlistItem = Product;

export interface AdminReply {
    text: string;
    date: string;
}

export interface Review {
    id: number;
    productId: number;
    productName: string;
    author: string;
    rating: number;
    comment: string;
    date: string;
    adminReply?: AdminReply;
}

export interface Coupon {
  id: number;
  code: string;
  discountPercent: number;
  isActive: boolean;
}

export interface Order {
    id: string;
    date: string;
    items: CartItem[];
    total: number;
    status: 'Pendente' | 'Enviado' | 'Entregue';
    appliedCoupon?: {
      code: string;
      discount: number;
    };
}


export const PRODUCT_CATEGORIES: Product['category'][] = ['Proteínas', 'Aminoácidos', 'Energia', 'Vitaminas', 'Hipercalóricos', 'Termogênicos'];
export const PRODUCT_BADGES: NonNullable<Product['badge']>[] = ['Mais Vendido', 'Novo Lançamento', ''];

// --- Site Content Management Types ---

export interface HeroContent {
  titleLine1: string;
  titleLine2: string;
  highlightedWord: string;
  subtitle: string;
  buttonText: string;
  backgroundImageUrl: string;
}

export interface FeatureContent {
  title: string;
  description: string;
}

export interface CategoryLinkContent {
    name: string;
    imageUrl: string;
}

export interface HomeContent {
  hero: HeroContent;
  features: [FeatureContent, FeatureContent, FeatureContent];
  categories: [CategoryLinkContent, CategoryLinkContent, CategoryLinkContent, CategoryLinkContent];
}

export interface AboutContent {
  header: {
    title: string;
    highlightedWord: string;
    backgroundImageUrl: string;
  };
  mission: {
    title: string;
    highlightedWord: string;
    text: string;
    imageUrl: string;
  };
  pillars: {
    title: string;
    highlightedWord: string;
    items: [FeatureContent, FeatureContent, FeatureContent];
  };
  squad: {
    title: string;
    highlightedWord: string;
    text: string;
    imageUrl: string;
  };
}

export interface SocialLinks {
  instagram: string;
  facebook: string;
  youtube: string;
}

export interface ContactContent {
    header: {
        title: string;
        highlightedWord: string;
        subtitle: string;
    };
    info: {
        address: string;
        email: string;
        hours: string;
    };
    socials: SocialLinks;
}

export interface SiteContent {
  home: HomeContent;
  about: AboutContent;
  contact: ContactContent;
}

export interface FeaturedReview extends Review {
    product: Product;
}