import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, TrendingUp, Bell, BarChart2, Menu, X } from 'lucide-react';
import { useAlerts } from '../context/AlertsContext';

/**
 * Top Navigation Bar component
 */
export default function Navbar() {
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { alerts } = useAlerts();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/products?search=${encodeURIComponent(query.trim())}`);
      setQuery('');
      setMenuOpen(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-white/5"
      style={{ background: 'rgba(2, 6, 23, 0.85)', backdropFilter: 'blur(20px)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-sky-500 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200">
              <BarChart2 size={16} className="text-white" />
            </div>
            <span className="text-xl font-bold gradient-text hidden sm:block">MarketHub</span>
          </Link>

          {/* Search bar (desktop) */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 mx-8 max-w-md">
            <div className="relative w-full">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products, brands..."
                className="w-full bg-slate-800/60 border border-slate-700 text-slate-200 placeholder-slate-500 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-all"
              />
            </div>
          </form>

          {/* Nav links (desktop) */}
          <div className="hidden md:flex items-center gap-4">
            <Link to="/products" className="text-slate-400 hover:text-white text-sm font-medium flex items-center gap-1.5 transition-colors">
              <TrendingUp size={15} /> Products
            </Link>

            {/* Alerts link with badge */}
            <Link to="/alerts" className="relative text-slate-400 hover:text-white transition-colors p-1" title="Price Alerts">
              <Bell size={18} />
              {alerts.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-indigo-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center">
                  {alerts.length > 9 ? '9+' : alerts.length}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button className="md:hidden text-slate-400" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden py-4 border-t border-white/5 space-y-3">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full bg-slate-800 border border-slate-700 text-slate-200 placeholder-slate-500 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
            </form>
            <Link to="/products" onClick={() => setMenuOpen(false)}
              className="block text-slate-300 hover:text-white py-2 text-sm font-medium">
              📊 Browse Products
            </Link>
            <Link to="/alerts" onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 text-slate-300 hover:text-white py-2 text-sm font-medium">
              🔔 Price Alerts
              {alerts.length > 0 && (
                <span className="bg-indigo-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                  {alerts.length}
                </span>
              )}
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
