import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, Bell, BellOff, Info } from 'lucide-react';

import LoadingSpinner from '../components/LoadingSpinner';
import PriceComparison from '../components/PriceComparison';
import PlatformBarChart from '../components/PlatformBarChart';
import PriceHistoryChart from '../components/PriceHistoryChart';
import PriceHeatmap from '../components/PriceHeatmap';
import PricePrediction from '../components/PricePrediction';
import RatingOverview from '../components/RatingOverview';
import AISummary from '../components/AISummary';
import SetAlertModal from '../components/SetAlertModal';

import { fetchProduct, fetchPrices, fetchHistory, fetchReviews } from '../services/api';
import { useAlerts } from '../context/AlertsContext';
import { useToast } from '../context/ToastContext';

const fmt = (n) => n ? `₹${Number(n).toLocaleString('en-IN')}` : 'N/A';

/**
 * ProductDashboard - Main product detail page with all insights
 */
export default function ProductDashboard() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct]       = useState(null);
  const [prices, setPrices]         = useState([]);
  const [priceStats, setPriceStats] = useState(null);
  const [history, setHistory]       = useState(null);
  const [reviews, setReviews]       = useState(null);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState('');
  const [activeTab, setActiveTab]   = useState('overview');
  const [showAlertModal, setShowAlertModal] = useState(false);

  const { hasAlert, addAlert, removeAlert, alerts } = useAlerts();
  const showToast = useToast();

  const alertActive = hasAlert(id);

  useEffect(() => {
    window.scrollTo(0, 0);
    loadAll();
  }, [id]);

  const loadAll = async () => {
    setLoading(true);
    setError('');
    try {
      const [prodRes, priceRes, histRes, revRes] = await Promise.all([
        fetchProduct(id),
        fetchPrices(id),
        fetchHistory(id),
        fetchReviews(id),
      ]);
      setProduct(prodRes.data.data);
      setPrices(priceRes.data.data || []);
      setPriceStats(priceRes.data.stats || null);
      setHistory(histRes.data.data || null);
      setReviews(revRes.data.data || null);
    } catch (err) {
      setError('Failed to load product data. Please ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const lowestPrice = prices.length ? Math.min(...prices.map((p) => p.price)) : null;
  const lowestPlatform = prices.find((p) => p.price === lowestPrice)?.platform;

  /** Handle alert toggle */
  const handleAlertClick = () => {
    if (alertActive) {
      const alert = alerts.find((a) => a.productId === id);
      if (alert) removeAlert(alert.id);
      showToast('Price alert removed.', 'info');
    } else {
      setShowAlertModal(true);
    }
  };

  /** Share product */
  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Product link copied to clipboard! 🔗', 'success');
  };

  const TABS = [
    { id: 'overview', label: '📊 Overview' },
    { id: 'history',  label: '📈 History'  },
    { id: 'heatmap',  label: '🌡️ Heatmap'  },
    { id: 'reviews',  label: '⭐ Reviews'  },
  ];

  if (loading) return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <LoadingSpinner text="Loading product dashboard..." />
    </div>
  );

  if (error) return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center">
      <div className="glass-card p-10">
        <p className="text-5xl mb-4">⚠️</p>
        <h2 className="text-white font-bold text-xl mb-2">Failed to load</h2>
        <p className="text-slate-400 text-sm mb-6">{error}</p>
        <Link to="/products" className="btn-primary inline-flex items-center gap-2">
          <ArrowLeft size={16} /> Back to Products
        </Link>
      </div>
    </div>
  );

  if (!product) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 pb-16">

      {/* ── Breadcrumb ── */}
      <div className="flex items-center gap-2 mb-6">
        <Link to="/products" className="flex items-center gap-1.5 text-slate-400 hover:text-white text-sm transition-colors">
          <ArrowLeft size={15} /> Products
        </Link>
        <span className="text-slate-700">/</span>
        <span className="text-slate-300 text-sm font-medium">{product.category}</span>
        <span className="text-slate-700">/</span>
        <span className="text-slate-500 text-sm truncate max-w-[200px]">{product.name}</span>
      </div>

      {/* ── Product Hero ── */}
      <div className="glass-card p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Image */}
          <div className="w-full md:w-56 h-52 flex-shrink-0 rounded-xl overflow-hidden bg-slate-800">
            <img src={product.image} alt={product.name}
              className="w-full h-full object-cover"
              onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=No+Image'; }} />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="badge-blue">{product.category}</span>
              <span className="badge bg-slate-700 text-slate-300">{product.brand}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white mb-3 leading-tight">{product.name}</h1>
            <p className="text-slate-400 text-sm leading-relaxed mb-4 max-w-2xl">{product.description}</p>

            {/* Price row */}
            <div className="flex flex-wrap items-end gap-5 mb-5">
              <div>
                <p className="stat-label mb-0.5">Lowest Price</p>
                <p className="text-4xl font-black text-emerald-400">{fmt(lowestPrice)}</p>
                {lowestPlatform && (
                  <p className="text-slate-400 text-xs mt-0.5">on <span className="text-white font-medium">{lowestPlatform}</span></p>
                )}
              </div>
              {priceStats && (
                <div className="flex gap-4 pb-1 text-sm">
                  <div>
                    <p className="stat-label mb-0.5">Avg Price</p>
                    <p className="text-slate-300 font-bold">{fmt(priceStats.average)}</p>
                  </div>
                  <div>
                    <p className="stat-label mb-0.5">Highest</p>
                    <p className="text-red-400 font-bold">{fmt(priceStats.highest)}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3">
              {/* Price Alert toggle */}
              <button
                onClick={handleAlertClick}
                className={`flex items-center gap-2 text-sm px-4 py-2.5 rounded-xl font-medium border transition-all ${
                  alertActive
                    ? 'bg-indigo-600/20 border-indigo-500/50 text-indigo-300 hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-400'
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-indigo-500/50 hover:text-indigo-300'
                }`}
              >
                {alertActive ? <BellOff size={15} /> : <Bell size={15} />}
                {alertActive ? 'Alert Active (click to remove)' : 'Set Price Alert'}
              </button>

              {/* Share */}
              <button
                onClick={handleShare}
                className="flex items-center gap-2 text-sm px-4 py-2.5 rounded-xl font-medium bg-slate-800 border border-slate-700 text-slate-300 hover:border-slate-500 transition-all"
              >
                <Share2 size={15} /> Share
              </button>
            </div>
          </div>

          {/* Specs (desktop sidebar) */}
          {product.specifications && Object.keys(product.specifications).length > 0 && (
            <div className="hidden lg:block w-64 flex-shrink-0 bg-slate-800/40 rounded-xl p-4 border border-white/5">
              <p className="stat-label mb-3 flex items-center gap-1"><Info size={12} /> Specifications</p>
              <div className="space-y-2">
                {Object.entries(product.specifications).slice(0, 7).map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-2">
                    <span className="text-slate-500 text-xs">{k}</span>
                    <span className="text-slate-300 text-xs font-medium text-right">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Tabs ── */}
      <div className="flex gap-1 mb-6 bg-slate-900/60 p-1.5 rounded-2xl border border-white/5 overflow-x-auto">
        {TABS.map((tab) => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`flex-1 min-w-[100px] py-2.5 px-3 rounded-xl text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── Tab Content ── */}
      <div>
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Side-by-side price comparison cards */}
            <PriceComparison data={prices} stats={priceStats} />
            {/* Bar chart: site-wise visual comparison */}
            <PlatformBarChart data={prices} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <PricePrediction prediction={history?.prediction} />
              <RatingOverview data={reviews} />
            </div>
            <AISummary data={reviews} />
          </div>
        )}

        {/* HISTORY TAB */}
        {activeTab === 'history' && (
          <div className="space-y-6">
            <PriceHistoryChart
              chartData={history?.chartData}
              platformChartData={history?.platformChartData}
              platforms={history?.platforms}
            />
            <PricePrediction prediction={history?.prediction} />
          </div>
        )}

        {/* HEATMAP TAB */}
        {activeTab === 'heatmap' && (
          <div className="space-y-6">
            <PriceHeatmap heatmapData={history?.heatmapData} />

            {/* Mobile specs section */}
            {product.specifications && (
              <div className="glass-card p-6 lg:hidden">
                <h2 className="section-title mb-4">📋 Specifications</h2>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(product.specifications).map(([k, v]) => (
                    <div key={k} className="bg-slate-800/50 rounded-xl p-3">
                      <p className="stat-label mb-1">{k}</p>
                      <p className="text-slate-200 text-sm font-semibold">{v}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* REVIEWS TAB */}
        {activeTab === 'reviews' && (
          <div className="space-y-6">
            <RatingOverview data={reviews} />
            <AISummary data={reviews} />
          </div>
        )}
      </div>

      {/* ── Set Alert Modal ── */}
      {showAlertModal && (
        <SetAlertModal
          product={product}
          currentPrice={lowestPrice}
          onClose={() => setShowAlertModal(false)}
          onConfirm={(targetPrice) => {
            addAlert({
              productId: id,
              productName: product.name,
              targetPrice,
              currentPrice: lowestPrice,
            });
            setShowAlertModal(false);
            showToast(`🔔 Alert set! We'll notify you when price drops to ${fmt(targetPrice)}`, 'success');
          }}
        />
      )}
    </div>
  );
}
