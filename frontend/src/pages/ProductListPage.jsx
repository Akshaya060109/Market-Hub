import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, Star, Tag, ArrowRight, ShoppingBag } from 'lucide-react';
import { fetchProducts } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

/** Format price in INR */
const fmt = (n) => n ? `₹${n.toLocaleString('en-IN')}` : 'N/A';

/**
 * ProductListPage - Shows search results as product cards
 */
export default function ProductListPage() {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState(searchParams.get('search') || '');
  const [inputVal, setInputVal] = useState(searchParams.get('search') || '');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const search = searchParams.get('search') || '';
    setQuery(search);
    setInputVal(search);
    loadProducts(search);
  }, [searchParams]);

  const loadProducts = async (search) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchProducts(search);
      setProducts(res.data.data || []);
    } catch (err) {
      setError('Failed to fetch products. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (inputVal.trim()) navigate(`/products?search=${encodeURIComponent(inputVal.trim())}`);
    else navigate('/products');
  };

  const getRatingColor = (r) => {
    if (r >= 4.5) return 'text-emerald-400';
    if (r >= 4) return 'text-sky-400';
    if (r >= 3) return 'text-amber-400';
    return 'text-red-400';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white mb-2">
          {query ? (
            <>Results for <span className="gradient-text">"{query}"</span></>
          ) : (
            'All Products'
          )}
        </h1>
        {!loading && (
          <p className="text-slate-400 text-sm">{products.length} products found</p>
        )}
      </div>

      {/* Search bar */}
      <form onSubmit={handleSearch} className="mb-8">
        <div className="flex gap-3 p-2 bg-slate-800/60 border border-slate-700 rounded-2xl max-w-xl focus-within:border-indigo-500 transition-all">
          <div className="flex-1 flex items-center gap-3 px-3">
            <Search size={16} className="text-slate-400" />
            <input type="text" value={inputVal} onChange={(e) => setInputVal(e.target.value)}
              placeholder="Refine your search..." className="w-full bg-transparent text-slate-200 placeholder-slate-500 focus:outline-none text-sm" />
          </div>
          <button type="submit" className="btn-primary text-sm px-4 py-2">Search</button>
        </div>
      </form>

      {/* Loading */}
      {loading && <LoadingSpinner text="Fetching products..." />}

      {/* Error */}
      {error && (
        <div className="glass-card p-6 border-red-500/30 text-center">
          <p className="text-red-400 font-medium mb-2">⚠️ {error}</p>
          <p className="text-slate-500 text-sm">Make sure the backend server is running on port 5000</p>
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && products.length === 0 && (
        <div className="text-center py-20">
          <ShoppingBag size={48} className="text-slate-600 mx-auto mb-4" />
          <h3 className="text-white font-bold text-xl mb-2">No products found</h3>
          <p className="text-slate-400 text-sm">Try a different search term</p>
          <button onClick={() => { setInputVal(''); navigate('/products'); }}
            className="btn-secondary mt-4">View all products</button>
        </div>
      )}

      {/* Product Grid */}
      {!loading && !error && products.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product._id} className="glass-card-hover overflow-hidden group flex flex-col">
              {/* Image */}
              <div className="relative h-48 bg-slate-800/50 overflow-hidden">
                <img src={product.image} alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=No+Image'; }} />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                <span className="absolute top-3 left-3 badge-blue">{product.category}</span>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <p className="text-slate-400 text-xs font-medium mb-1">{product.brand}</p>
                <h3 className="text-white font-bold text-base mb-3 line-clamp-2 leading-snug">{product.name}</h3>

                <div className="flex items-center justify-between mb-4">
                  {/* Lowest price */}
                  <div>
                    <p className="stat-label mb-0.5">Lowest Price</p>
                    <p className="text-2xl font-black text-emerald-400">{fmt(product.lowestPrice)}</p>
                  </div>
                  {/* Rating */}
                  {product.avgRating && (
                    <div className="flex flex-col items-end">
                      <div className={`flex items-center gap-1 font-bold text-lg ${getRatingColor(product.avgRating)}`}>
                        <Star size={14} fill="currentColor" /> {product.avgRating}
                      </div>
                      <p className="stat-label">{product.platformCount} platforms</p>
                    </div>
                  )}
                </div>

                {/* CTA */}
                <Link to={`/product/${product._id}`}
                  className="mt-auto btn-primary text-center text-sm py-2.5 flex items-center justify-center gap-2 group/btn">
                  View Details
                  <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
