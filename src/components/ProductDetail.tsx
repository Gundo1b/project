import { X, Star, Heart, Shield, Truck, RefreshCw, CheckCircle } from 'lucide-react';

interface ProductDetailProps {
  product: {
    id: number;
    name: string;
    brand: string;
    category: string;
    image: string;
    rating: number;
    reviewCount: number;
    badge?: 'New' | 'Sale' | 'Hot' | 'Limited';
    description: string;
    specs: Record<string, string>;
    inStock: boolean;
  } | null;
  onClose: () => void;
  onContact: any;
}

const badgeColors: Record<string, string> = {
  New: 'bg-emerald-100 text-emerald-700',
  Sale: 'bg-red-100 text-red-700',
  Hot: 'bg-orange-100 text-orange-700',
  Limited: 'bg-blue-100 text-blue-700',
};

export default function ProductDetail({ product, onClose, onContact }: ProductDetailProps) {
  if (!product) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
          <div className="relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors"
            >
              <X className="w-5 h-5 text-gray-700" />
            </button>

            <div className="relative bg-gray-50 rounded-t-3xl overflow-hidden aspect-video">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <span className={`absolute top-4 left-4 text-sm font-bold px-3 py-1.5 rounded-full ${badgeColors[product.badge]}`}>
                  {product.badge}
                </span>
              )}
              {!product.inStock && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="bg-white text-gray-800 font-bold px-6 py-3 rounded-full text-lg">
                    Out of Stock
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="p-6 md:p-8">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-sm text-blue-600 font-semibold uppercase tracking-wider mb-1">{product.brand}</p>
                <h2 className="text-2xl font-bold text-gray-900 leading-tight">{product.name}</h2>
              </div>
              <button className="flex-shrink-0 w-10 h-10 border border-gray-200 rounded-xl flex items-center justify-center hover:bg-red-50 hover:border-red-200 transition-colors">
                <Heart className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${star <= Math.round(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-gray-900">{product.rating}</span>
              <span className="text-sm text-gray-400">({product.reviewCount.toLocaleString()} reviews)</span>
            </div>

            <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

            <div className="bg-gray-50 rounded-2xl p-4 mb-6">
              <h3 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wider">Specifications</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs text-gray-500">{key}: </span>
                      <span className="text-sm font-medium text-gray-800">{value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="flex flex-col items-center gap-1 p-3 bg-blue-50 rounded-xl">
                <Truck className="w-5 h-5 text-blue-600" />
                <span className="text-xs font-medium text-gray-700 text-center">Free Shipping</span>
              </div>
              <div className="flex flex-col items-center gap-1 p-3 bg-emerald-50 rounded-xl">
                <Shield className="w-5 h-5 text-emerald-600" />
                <span className="text-xs font-medium text-gray-700 text-center">2-Year Warranty</span>
              </div>
              <div className="flex flex-col items-center gap-1 p-3 bg-amber-50 rounded-xl">
                <RefreshCw className="w-5 h-5 text-amber-600" />
                <span className="text-xs font-medium text-gray-700 text-center">30-Day Return</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => { onContact(product); onClose(); }}
                className="flex-1 flex items-center justify-center py-3.5 rounded-xl font-semibold transition-all bg-blue-600 hover:bg-blue-700 text-white active:scale-95"
              >
                Contact
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
