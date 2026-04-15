import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, TrendingUp, Shield, Zap, Star, ArrowRight, BarChart2, ShoppingCart, Link2, X } from 'lucide-react';

/** Popular searches */
const POPULAR = ['iPhone 15 Pro', 'Samsung TV', 'Sony Headphones', 'Dell XPS', 'Samsung S24 Ultra'];

/**
 * HomePage - Landing page with hero, search, paste-link, features, and stats
 */
export default function HomePage() {
  const [query, setQuery] = useState('');
  const [pasteLink, setPasteLink] = useState('');
  const [pasteMode, setPasteMode] = useState(false);
  const [pasteError, setPasteError] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/products?search=${encodeURIComponent(query.trim())}`);
  };

  const quickSearch = (term) => navigate(`/products?search=${encodeURIComponent(term)}`);

  /** Handle paste-a-link: extract a product keyword from URL */
  const handlePasteLink = (e) => {
    e.preventDefault();
    setPasteError('');
    const url = pasteLink.trim();
    if (!url) { setPasteError('Please paste a product URL.'); return; }

    try {
      const parsed = new URL(url);
      const path = parsed.pathname;

      // Try to extract product keyword from common e-commerce URL patterns
      let keyword = '';

      // Amazon: /dp/ASIN or /product-name/dp/...
      const amazonMatch = path.match(/\/([^/]+)\/dp\//);
      if (amazonMatch) keyword = amazonMatch[1].replace(/-/g, ' ');

      // Flipkart: /productname/p/itm...
      const flipkartMatch = path.match(/\/([^/]+)\/p\//);
      if (flipkartMatch) keyword = flipkartMatch[1].replace(/-/g, ' ');

      // Generic: use last path segment or hostname keyword
      if (!keyword) {
        const parts = path.split('/').filter(Boolean);
        keyword = parts[parts.length - 1]?.replace(/[-_]/g, ' ') || parsed.hostname;
      }

      keyword = keyword.slice(0, 60); // limit length
      navigate(`/products?search=${encodeURIComponent(keyword)}`);
    } catch {
      setPasteError('Invalid URL. Please paste a valid product link from Amazon, Flipkart, etc.');
    }
  };

  return (
    <div className="min-h-screen">

      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden pt-16 pb-24 px-4">
        {/* Background glow blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl"></div>
          <div className="absolute top-20 right-20 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-40 bg-indigo-900/20 blur-3xl"></div>
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/30 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
            <span className="text-indigo-300 text-sm font-medium">Live price tracking across 10+ platforms</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black mb-6 leading-tight text-shadow">
            Find the <span className="gradient-text">Best Price</span>
            <br />for Any Product
          </h1>

          <p className="text-slate-400 text-lg sm:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Compare prices across Amazon, Flipkart & more. Get AI insights,
            price predictions, and know the <strong className="text-slate-200">perfect time to buy</strong>.
          </p>

          {/* Tab switcher: Search vs Paste Link */}
          <div className="flex justify-center gap-2 mb-4">
            <button
              onClick={() => setPasteMode(false)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                !pasteMode
                  ? 'bg-indigo-600 text-white shadow shadow-indigo-900/50'
                  : 'bg-slate-800 text-slate-400 hover:text-white border border-slate-700'
              }`}
            >
              🔍 Search by name
            </button>
            <button
              onClick={() => setPasteMode(true)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                pasteMode
                  ? 'bg-indigo-600 text-white shadow shadow-indigo-900/50'
                  : 'bg-slate-800 text-slate-400 hover:text-white border border-slate-700'
              }`}
            >
              🔗 Paste product link
            </button>
          </div>

          {/* Search bar — keyword mode */}
          {!pasteMode && (
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-6">
              <div className="flex gap-3 p-2 bg-slate-800/60 border border-slate-700 rounded-2xl backdrop-blur-sm focus-within:border-indigo-500 transition-all shadow-2xl">
                <div className="flex-1 flex items-center gap-3 px-3">
                  <Search size={20} className="text-slate-400 flex-shrink-0" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for products, e.g. Samsung 32 inch TV..."
                    className="w-full bg-transparent text-slate-200 placeholder-slate-500 focus:outline-none text-base"
                  />
                </div>
                <button type="submit" className="btn-primary flex items-center gap-2 whitespace-nowrap">
                  <Search size={16} /> Compare Prices
                </button>
              </div>
            </form>
          )}

          {/* Paste link mode */}
          {pasteMode && (
            <form onSubmit={handlePasteLink} className="max-w-2xl mx-auto mb-6">
              <div className="flex gap-3 p-2 bg-slate-800/60 border border-slate-700 rounded-2xl backdrop-blur-sm focus-within:border-indigo-500 transition-all shadow-2xl">
                <div className="flex-1 flex items-center gap-3 px-3">
                  <Link2 size={20} className="text-indigo-400 flex-shrink-0" />
                  <input
                    type="url"
                    value={pasteLink}
                    onChange={(e) => { setPasteLink(e.target.value); setPasteError(''); }}
                    placeholder="Paste Amazon / Flipkart product URL here..."
                    className="w-full bg-transparent text-slate-200 placeholder-slate-500 focus:outline-none text-base"
                  />
                  {pasteLink && (
                    <button type="button" onClick={() => setPasteLink('')} className="text-slate-500 hover:text-white">
                      <X size={16} />
                    </button>
                  )}
                </div>
                <button type="submit" className="btn-primary flex items-center gap-2 whitespace-nowrap">
                  <ArrowRight size={16} /> Find Product
                </button>
              </div>
              {pasteError && (
                <p className="text-red-400 text-xs mt-2 text-left px-2">{pasteError}</p>
              )}
              <p className="text-slate-600 text-xs mt-2">
                Supports Amazon.in, Flipkart, Croma, and other e-commerce URLs
              </p>
            </form>
          )}

          {/* Popular searches */}
          {!pasteMode && (
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              <span className="text-slate-500 text-sm self-center">Popular:</span>
              {POPULAR.map((term) => (
                <button key={term} onClick={() => quickSearch(term)}
                  className="text-xs bg-slate-800/80 hover:bg-indigo-600/30 border border-slate-700 hover:border-indigo-500/50 text-slate-300 hover:text-indigo-300 px-3 py-1.5 rounded-full transition-all duration-200">
                  {term}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Features Section ── */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { icon: <BarChart2 size={24} />, color: 'indigo', title: 'Price Comparison', desc: 'Compare real-time prices from Amazon, Flipkart, Croma & more in one view.' },
            { icon: <TrendingUp size={24} />, color: 'sky', title: 'Price Prediction', desc: 'AI-powered forecast tells you when prices will drop so you can buy smart.' },
            { icon: <Zap size={24} />, color: 'emerald', title: 'Instant Insights', desc: 'Heatmaps, ratings, pros & cons — everything you need to decide in seconds.' },
          ].map((f) => (
            <div key={f.title} className="glass-card-hover p-6">
              <div className={`w-12 h-12 rounded-xl bg-${f.color}-500/20 flex items-center justify-center mb-4 text-${f.color}-400`}>
                {f.icon}
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* ── Categories ── */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">Browse by Category</h2>
          <p className="text-slate-400 text-sm">Pick a category to explore trending deals</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
          {[
            { label: 'Smartphones', emoji: '📱' },
            { label: 'Laptops',     emoji: '💻' },
            { label: 'Televisions', emoji: '📺' },
            { label: 'Headphones',  emoji: '🎧' },
            { label: 'Cameras',     emoji: '📷' },
            { label: 'Tablets',     emoji: '📲' },
          ].map(({ label, emoji }) => (
            <button key={label} onClick={() => quickSearch(label)}
              className="glass-card-hover p-5 flex flex-col items-center gap-2 cursor-pointer group">
              <span className="text-3xl group-hover:scale-125 transition-transform duration-200">{emoji}</span>
              <span className="text-slate-300 text-sm font-medium">{label}</span>
            </button>
          ))}
        </div>

        {/* ── Stats Banner ── */}
        <div className="glass-card p-8"
          style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(14,165,233,0.10) 100%)' }}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '10+',   label: 'Platforms Tracked' },
              { value: '50K+',  label: 'Products Listed'   },
              { value: '₹2.4Cr', label: 'Savings This Month' },
              { value: '99.9%', label: 'Uptime'            },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-black gradient-text mb-1">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
