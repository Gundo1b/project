import { Star, Heart, Eye } from 'lucide-react';

interface ProductCardProps {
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
  };
  onContact: () => void;
  onViewDetails: any;
}

const badgeColors: Record<string, string> = {
  New: 'bg-emerald-500',
  Sale: 'bg-red-500',
  Hot: 'bg-orange-500',
  Limited: 'bg-blue-600',
};

export default function ProductCard({ product, onContact, onViewDetails }: ProductCardProps) {
  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col">
      <div className="relative overflow-hidden bg-gray-50 aspect-[4/3]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {product.badge && (
          <span className={`absolute top-3 left-3 ${badgeColors[product.badge]} text-white text-xs font-bold px-2.5 py-1 rounded-full`}>
            {product.badge}
          </span>
        )}

        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-white text-gray-800 text-sm font-bold px-4 py-2 rounded-full">
              Out of Stock
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

        <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <button
            onClick={() => onViewDetails(product)}
            className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-50 transition-colors"
          >
            <Eye className="w-4 h-4 text-gray-700" />
          </button>
          <button className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-50 transition-colors">
            <Heart className="w-4 h-4 text-gray-700" />
          </button>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-blue-600 font-semibold uppercase tracking-wider mb-1">{product.brand}</p>
        <h3
          className="font-semibold text-gray-900 text-sm leading-snug mb-2 line-clamp-2 cursor-pointer hover:text-blue-600 transition-colors"
          onClick={() => onViewDetails(product)}
        >
          {product.name}
        </h3>

        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-3.5 h-3.5 ${star <= Math.round(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.reviewCount.toLocaleString()})</span>
        </div>

        <button
          onClick={onContact}
          className="w-full flex items-center justify-center py-2.5 rounded-xl text-sm font-semibold transition-all bg-blue-600 hover:bg-blue-700 text-white active:scale-95"
        >
          Contact
        </button>
      </div>
    </div>
  );
}
