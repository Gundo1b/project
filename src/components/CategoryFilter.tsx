import { Tv, Smartphone, Laptop, Headphones, Watch, Gamepad2, Camera, Tablet, LayoutGrid } from 'lucide-react';

interface Category {
  id: string;
  label: string;
  count: number;
}

interface CategoryFilterProps {
  categories: Category[];
  activeCategory: string;
  onCategoryChange: (id: string) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  all: <LayoutGrid className="w-4 h-4" />,
  TVs: <Tv className="w-4 h-4" />,
  Phones: <Smartphone className="w-4 h-4" />,
  Laptops: <Laptop className="w-4 h-4" />,
  Audio: <Headphones className="w-4 h-4" />,
  Wearables: <Watch className="w-4 h-4" />,
  Gaming: <Gamepad2 className="w-4 h-4" />,
  Cameras: <Camera className="w-4 h-4" />,
  Tablets: <Tablet className="w-4 h-4" />,
};

export default function CategoryFilter({ categories, activeCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onCategoryChange(cat.id)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all flex-shrink-0 ${
            activeCategory === cat.id
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
              : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-200 hover:text-blue-600'
          }`}
        >
          {iconMap[cat.id]}
          {cat.label}
          <span className={`text-xs px-1.5 py-0.5 rounded-full ${
            activeCategory === cat.id ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-500'
          }`}>
            {cat.count}
          </span>
        </button>
      ))}
    </div>
  );
}
