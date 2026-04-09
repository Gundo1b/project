import { ArrowRight, Shield, Truck, RefreshCw } from 'lucide-react';

interface HeroProps {
  onShopNow: () => void;
}

export default function Hero({ onShopNow }: HeroProps) {
  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
              <span className="text-blue-300 text-sm font-medium">New Arrivals Every Week</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Next-Gen Tech
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                At Your Fingertips
              </span>
            </h1>

            <p className="text-slate-300 text-lg mb-8 leading-relaxed max-w-lg">
              Discover the latest smartphones, laptops, TVs, and more. Premium electronics
              with premium quality and same-day delivery.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={onShopNow}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-7 py-3.5 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-blue-500/25 active:scale-95"
              >
                Shop Now
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white px-7 py-3.5 rounded-xl font-semibold transition-all">
                View Deals
              </button>
            </div>

            <div className="flex flex-wrap gap-6 mt-10">
              <div className="flex items-center gap-2 text-slate-300">
                <Truck className="w-4 h-4 text-blue-400" />
                <span className="text-sm">Free Shipping</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Shield className="w-4 h-4 text-blue-400" />
                <span className="text-sm">2-Year Warranty</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <RefreshCw className="w-4 h-4 text-blue-400" />
                <span className="text-sm">30-Day Returns</span>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent rounded-3xl" />
              <img
                src="https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=700"
                alt="Featured Electronics"
                className="w-full max-w-md rounded-3xl shadow-2xl shadow-blue-900/50 object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                    <span className="text-green-600 font-bold text-sm">4.9</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Rated #1 Tech Store</p>
                    <p className="text-gray-500 text-xs">50,000+ happy customers</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-blue-600 text-white rounded-2xl px-4 py-2 shadow-xl">
                <p className="font-bold text-sm">Up to 40% OFF</p>
                <p className="text-blue-200 text-xs">Limited time deals</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/5 bg-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {[
              { value: '12,000+', label: 'Products' },
              { value: '50K+', label: 'Happy Customers' },
              { value: '500+', label: 'Top Brands' },
              { value: '4.9/5', label: 'Average Rating' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-slate-400 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
