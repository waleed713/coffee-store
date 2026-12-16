export type StoreProduct = {
  slug: string; name: string; category: 'Single Origin' | 'Blends' | 'Decaf' | 'Gear';
  price: number; weight: string; origin: string; notes: string; description: string;
  image: string; badge?: string; brew?: string; sample?: boolean;
};

// Starter catalogue based on the supplied homepage. Confirm all prices and product details before launch.
export const products: StoreProduct[] = [
  { slug: 'guatemala-santa-clara-gesha', name: 'Guatemala Santa Clara Estate Gesha', category: 'Single Origin', price: 48, weight: '150g', origin: 'Guatemala', notes: 'Floral · Citrus · Honey', description: 'A bright, expressive coffee presented with delicate floral character and a sweet citrus finish.', image: 'photo-1442512595331-e89e73853f31', badge: 'SPECIAL RELEASE', brew: 'Pour-over' },
  { slug: 'seasonal-blend-one-kilo', name: 'Seasonal Blend', category: 'Blends', price: 82, weight: '1kg', origin: 'Australia', notes: 'Chocolate · Caramel · Sweet', description: 'A versatile everyday blend with a familiar, comforting flavour direction.', image: 'photo-1447933601403-0c6688de566e', brew: 'Espresso' },
  { slug: 'colombia-la-serrania-decaf', name: 'Colombia La Serrania DECAF', category: 'Decaf', price: 26, weight: '250g', origin: 'Colombia', notes: 'Milk Chocolate · Stone Fruit', description: 'A decaffeinated option for a full-flavoured cup at any time of day.', image: 'photo-1559525839-b184a4d698c7', brew: 'Filter or espresso' },
  { slug: 'el-salvador-finca-aguacatal', name: 'El Salvador Finca Aguacatal', category: 'Single Origin', price: 32, weight: '250g', origin: 'El Salvador', notes: 'Orange · Caramel · Almond', description: 'A balanced single origin with a sweet, approachable tasting profile.', image: 'photo-1495474472287-4d71bcdd2085', brew: 'Pour-over' },
  { slug: 'ethiopia-bishan-wate', name: 'Ethiopia Bishan Wate', category: 'Single Origin', price: 32, weight: '250g', origin: 'Ethiopia', notes: 'Jasmine · Peach · Bergamot', description: 'A lively coffee with floral aromatics and fruit-led tasting notes.', image: 'photo-1511537190424-bbbab87ac5eb', brew: 'Pour-over' },
  { slug: 'kenya-ndocha-estate-ab', name: 'Kenya Ndocha Estate AB', category: 'Single Origin', price: 34, weight: '250g', origin: 'Kenya', notes: 'Blackcurrant · Citrus · Floral', description: 'A vibrant profile with layered fruit and floral character.', image: 'photo-1501339847302-ac426a4a7cbb', brew: 'Pour-over' },
  { slug: 'seasonal-blend-250g', name: 'Seasonal Blend', category: 'Blends', price: 23.5, weight: '250g', origin: 'Australia', notes: 'Chocolate · Caramel · Sweet', description: 'A smaller bag of the house seasonal blend for everyday brewing.', image: 'photo-1498804103079-a6351b050096', brew: 'Espresso' },
  { slug: 'single-origin-shojis-choice', name: "Single Origin Shoji's Choice", category: 'Single Origin', price: 28, weight: '250g', origin: 'Seasonal', notes: 'A rotating seasonal selection', description: 'A rotating single-origin selection. Check the current pack for specific origin and tasting information.', image: 'photo-1509042239860-f550ce710b93', brew: 'Filter' },
  { slug: 'aeropress-maker', name: 'Aeropress Maker', category: 'Gear', price: 69, weight: '1 item', origin: 'Brewing gear', notes: 'Everyday brewing companion', description: 'A compact brewing tool for simple, repeatable coffee preparation.', image: 'photo-1517668808822-9ebb02f2a0e6' },
  { slug: 'cap-v2', name: 'Cap v2.0', category: 'Gear', price: 40, weight: '1 item', origin: 'Merchandise', notes: 'Signature identity', description: 'A simple everyday cap from the Artificer-inspired sample catalogue.', image: 'photo-1521369909029-2afed882baee' },
  { slug: 'logo-market-tote', name: 'Logo Market Tote', category: 'Gear', price: 50, weight: '1 item', origin: 'Merchandise', notes: 'Daily coffee companion', description: 'A reusable tote for everyday essentials.', image: 'photo-1544816155-12df9643f363' },
  { slug: 'attaque-socks', name: 'Socks Attaque x Artificer', category: 'Gear', price: 30, weight: '1 pair', origin: 'Merchandise', notes: 'Everyday collaboration', description: 'A sample merchandise listing for the supplied storefront concept.', image: 'photo-1586350977771-b3b0abd50c82' }
];

export const imageUrl = (id: string, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
export const money = (price: number) => new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(price);
