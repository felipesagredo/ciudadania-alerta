import './App.css';
import MapView from './components/Map/MapView';
import AlertForm from './components/AlertForm/AlertForm';
import AlertList from './components/AlertList/AlertList';
import { useGeoLocation } from './hooks/useGeoLocation';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Map as MapIcon, List, PlusCircle, X, User as UserIcon, Settings, Navigation, LogIn } from 'lucide-react';
import { useAuth } from './hooks/useAuth';
import RegisterForm from './components/Auth/RegisterForm';
import UserMenu from './components/UserMenu/UserMenu';

function App() {
  const { position, error } = useGeoLocation();
  const { user, login, isAuthenticated } = useAuth();
  const [activeView, setActiveView] = useState('map'); // 'map', 'list', 'report'
  const [showReportModal, setShowReportModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('register');
  const [displayError, setDisplayError] = useState(null);
  const [mapCenter, setMapCenter] = useState(null);

  useEffect(() => {
    if (position && !mapCenter) {
      setMapCenter([position.lat, position.lng]);
    }
  }, [position, mapCenter]);

  const handleRecenter = () => {
    if (position) {
      setMapCenter([position.lat, position.lng]);
    }
  };

  useEffect(() => {
    if (error) {
      setDisplayError(error);
      const timer = setTimeout(() => {
        setDisplayError(null);
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const handleReportClick = () => {
    if (isAuthenticated) {
      setShowReportModal(true);
    } else {
      setAuthModalMode('register');
      setShowRegisterModal(true);
    }
  };

  return (
    <div className="app-shell">
      {/* Background Map */}
      <div className="main-map-container">
        {position ? (
          <>
            <MapView center={mapCenter || [position.lat, position.lng]} userLocation={[position.lat, position.lng]} />
            <button className="recenter-btn glass" onClick={handleRecenter}>
              <Navigation size={20} />
            </button>
          </>
        ) : (
          <div className="loading-screen">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="loader"
            />
            <p>Sincronizando ubicación satelital...</p>
          </div>
        )}
      </div>

      {/* Floating Header */}
      <header className="floating-header glass">
        <div className="brand">
          <AlertTriangle className="icon-primary" />
          <h1>Ciudadanía<span>Alerta</span></h1>
        </div>
        <div className="header-actions">
          <div className="status-badge">
            {isAuthenticated ? (
              <div className="user-info" onClick={() => setShowUserMenu(true)} style={{ cursor: 'pointer' }}>
                <UserIcon size={14} />
                <span>Hola, {user?.name.split(' ')[0]}</span>
              </div>
            ) : (
              <div className="guest-info" onClick={() => {
                setAuthModalMode('login');
                setShowRegisterModal(true);
              }} style={{ cursor: 'pointer' }}>
                <LogIn size={14} />
                <span>Iniciar Sesión</span>
              </div>
            )}
          </div>
          {!isAuthenticated && (
            <div className="status-badge live-badge hide-mobile">
              <div className="pulse-dot" />
              En Vivo: Tu Sector
            </div>
          )}
          {isAuthenticated && (
            <button className="menu-trigger glass" onClick={() => setShowUserMenu(true)}>
              <Settings size={20} />
            </button>
          )}
        </div>
      </header>

      {/* Sidebar / Overlay UI */}
      <AnimatePresence>
        {activeView === 'list' && (
          <motion.aside 
            initial={{ x: -400 }}
            animate={{ x: 0 }}
            exit={{ x: -400 }}
            className="sidebar glass"
          >
            <div className="sidebar-header">
              <h2>Alertas Cercanas</h2>
              <button onClick={() => setActiveView('map')} className="close-btn">
                <X size={20} />
              </button>
            </div>
            <div className="sidebar-content">
              <AlertList />
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* User Menu Panel */}
      <UserMenu isOpen={showUserMenu} onClose={() => setShowUserMenu(false)} />

      {/* Auth Modal (Register) */}
      <AnimatePresence>
        {showRegisterModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="modal-content glass"
            >
              <button className="modal-close" onClick={() => setShowRegisterModal(false)}>
                <X />
              </button>
              <RegisterForm 
                initialMode={authModalMode}
                onRegister={(data) => {
                  login(data);
                  setShowRegisterModal(false);
                  if (authModalMode === 'register') {
                    setShowReportModal(true);
                  }
                }} 
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Report Modal */}
      <AnimatePresence>
        {showReportModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="modal-content glass"
            >
              <button className="modal-close" onClick={() => setShowReportModal(false)}>
                <X />
              </button>
              <AlertForm onSuccess={() => setShowReportModal(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      <nav className="bottom-nav glass">
        <button 
          className={activeView === 'map' ? 'active' : ''} 
          onClick={() => setActiveView('map')}
        >
          <MapIcon size={24} />
          <span>Mapa</span>
        </button>
        
        <button className="btn-report" onClick={handleReportClick}>
          <div className="btn-report-inner">
            <PlusCircle size={32} />
          </div>
          <span>Reportar</span>
        </button>

        <button 
          className={activeView === 'list' ? 'active' : ''} 
          onClick={() => setActiveView('list')}
        >
          <List size={24} />
          <span>Lista</span>
        </button>
      </nav>

      <AnimatePresence>
        {displayError && (
          <motion.div 
            initial={{ opacity: 0, y: -20, x: 20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="error-toast glass"
          >
            <div className="toast-content">
              <AlertTriangle size={18} color="var(--danger)" />
              <span>{displayError}</span>
              <button className="toast-close" onClick={() => setDisplayError(null)}>
                <X size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
