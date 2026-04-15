import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ProductListPage from './pages/ProductListPage';
import ProductDashboard from './pages/ProductDashboard';
import PriceAlertsPage from './pages/PriceAlertsPage';
import { ToastProvider } from './context/ToastContext';
import { AlertsProvider } from './context/AlertsContext';

/**
 * Root App component with React Router and context providers
 */
function App() {
  return (
    <BrowserRouter>
      {/* AlertsProvider manages price alert state (localStorage-backed) */}
      <AlertsProvider>
        {/* ToastProvider enables global toast notifications */}
        <ToastProvider>
          <div className="min-h-screen">
            <Navbar />
            <Routes>
              <Route path="/"            element={<HomePage />} />
              <Route path="/products"    element={<ProductListPage />} />
              <Route path="/product/:id" element={<ProductDashboard />} />
              <Route path="/alerts"      element={<PriceAlertsPage />} />
            </Routes>
          </div>
        </ToastProvider>
      </AlertsProvider>
    </BrowserRouter>
  );
}

export default App;
