import { getApiBaseUrl } from '@/lib/api';
import { ProductCard } from '@/components/ui/ProductCard';

interface Product {
  id: string;
  slug: string;
  title: string;
  basePrice: number;
  imageUrl?: string;
}

// Mock products for visual testing until API is fully ready
const MOCK_PRODUCTS: Product[] = [
  { id: '1', slug: 'premium-watch', title: 'שעון יוקרה מוזהב', basePrice: 499.90, imageUrl: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80' },
  { id: '2', slug: 'wireless-headphones', title: 'אוזניות ביטול רעשים', basePrice: 249.00, imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80' },
  { id: '3', slug: 'smart-speaker', title: 'רמקול חכם ביתי', basePrice: 159.90, imageUrl: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?w=800&q=80' },
  { id: '4', slug: 'leather-wallet', title: 'ארנק עור איטלקי', basePrice: 89.90, imageUrl: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=80' },
];

async function getProducts(): Promise<Product[]> {
  const baseUrl = getApiBaseUrl();
  try {
    // Attempt to fetch from API
    const res = await fetch(`${baseUrl}/products`, { cache: 'no-store' });
    if (!res.ok) {
      // If API fails (e.g. startup), return mock data so user sees SOMETHING beautiful
      console.warn('API fetch failed, falling back to mock data');
      return MOCK_PRODUCTS;
    }
    const data = await res.json();
    return data.length > 0 ? data : MOCK_PRODUCTS; // Fallback if empty array
  } catch (error) {
    console.error("Error fetching products:", error);
    return MOCK_PRODUCTS;
  }
}

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 selection:bg-orange-500 selection:text-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-slate-900 border-b border-slate-800">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-slate-900 to-orange-500/10" />
        </div>
        <div className="relative max-w-7xl mx-auto py-24 px-6 lg:px-8 flex flex-col items-center text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 drop-shadow-lg">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">Drop</span>
            <span className="text-orange-500">Start</span>
          </h1>
          <p className="mt-4 max-w-2xl text-xl text-slate-300">
            החנות החדשה שלך. עיצוב פרימיום, חווית קנייה מושלמת.
          </p>
          <div className="mt-10 flex gap-4">
            <a href="#products" className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold hover:bg-slate-200 transition">
              קנה עכשיו
            </a>
            <button className="border border-slate-600 text-slate-300 px-8 py-3 rounded-full font-medium hover:bg-slate-800 transition">
              מי אנחנו
            </button>
          </div>
        </div>
      </div>

      <main id="products" className="max-w-7xl mx-auto py-16 px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white mb-8 border-r-4 border-orange-500 pr-4">המוצרים הנבחרים</h2>

        {products.length === 0 ? (
          <div className="text-center py-20 bg-slate-800/50 rounded-2xl border border-dashed border-slate-700">
            <p className="text-xl text-slate-400">טוען מוצרים...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                title={product.title}
                price={Number(product.basePrice)}
                image={product.imageUrl || 'https://via.placeholder.com/300'}
                slug={product.slug}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="bg-slate-950 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 text-center text-slate-500">
          <p>© 2026 DropStart. כל הזכויות שמורות.</p>
        </div>
      </footer>
    </div>
  );
}
