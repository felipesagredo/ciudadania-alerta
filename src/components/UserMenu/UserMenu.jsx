import { motion, AnimatePresence } from 'framer-motion';
import { User, Settings, LifeBuoy, LogOut, X, ChevronRight, Bell, Moon, Map as MapIcon, Sun, Flame } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useSettings } from '../../context/SettingsContext';
import ProfileModal from '../Auth/ProfileModal';
import { useState } from 'react';

export default function UserMenu({ isOpen, onClose }) {
  const { user, logout } = useAuth();
  const { 
    darkMode, setDarkMode, 
    mapStyle, setMapStyle, 
    notificationsEnabled, setNotificationsEnabled,
    showHeatmap, setShowHeatmap 
  } = useSettings();
  const [showProfileEdit, setShowProfileEdit] = useState(false);

  const cycleMapStyle = () => {
    const styles = ['dark', 'streets', 'satellite'];
    const currentIndex = styles.indexOf(mapStyle);
    const nextIndex = (currentIndex + 1) % styles.length;
    setMapStyle(styles[nextIndex]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="menu-overlay"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            drag="x"
            dragConstraints={{ left: 0, right: 350 }}
            dragElastic={0.1}
            onDragEnd={(e, info) => {
              if (info.offset.x > 100) onClose();
            }}
            className="user-menu-panel glass"
          >
            <div className="menu-header">
              <button onClick={onClose} className="close-menu-btn">
                <X size={20} />
              </button>
              <h2>Configuración</h2>
            </div>

            <div className="menu-content">
              {/* User Profile Summary */}
              <div className="profile-section" onClick={() => setShowProfileEdit(true)} style={{ cursor: 'pointer' }}>
                <div className="profile-avatar">
                  {user?.name.charAt(0).toUpperCase()}
                </div>
                <div className="profile-info">
                  <h3>{user?.name}</h3>
                  <p>{user?.email}</p>
                </div>
                <ChevronRight size={16} className="item-arrow" />
              </div>

              {/* Menu Groups */}
              <div className="menu-group">
                <h4 className="group-title">Mi Cuenta</h4>
                <button className="menu-item" onClick={() => setShowProfileEdit(true)}>
                  <div className="item-icon"><User size={18} /></div>
                  <span>Perfil Ciudadano</span>
                  <ChevronRight size={16} className="item-arrow" />
                </button>
                <button className="menu-item" onClick={() => setNotificationsEnabled(!notificationsEnabled)}>
                  <div className="item-icon"><Bell size={18} /></div>
                  <span>Notificaciones</span>
                  <div className={`toggle-switch ${notificationsEnabled ? 'active' : ''}`}></div>
                </button>
              </div>

              <div className="menu-group">
                <h4 className="group-title">Preferencias</h4>
                <button className="menu-item" onClick={() => setDarkMode(!darkMode)}>
                  <div className="item-icon">
                    {darkMode ? <Moon size={18} /> : <Sun size={18} />}
                  </div>
                  <span>{darkMode ? 'Modo Oscuro' : 'Modo Claro'}</span>
                  <div className={`toggle-switch ${darkMode ? 'active' : ''}`}></div>
                </button>
                <button className="menu-item" onClick={() => setShowHeatmap(!showHeatmap)}>
                  <div className="item-icon"><Flame size={18} /></div>
                  <span>Mapa de Calor</span>
                  <div className={`toggle-switch ${showHeatmap ? 'active' : ''}`}></div>
                </button>
                <button className="menu-item" onClick={cycleMapStyle}>
                  <div className="item-icon"><MapIcon size={18} /></div>
                  <div className="style-info">
                    <span>Estilo de Mapa</span>
                    <small>{mapStyle.toUpperCase()}</small>
                  </div>
                  <ChevronRight size={16} className="item-arrow" />
                </button>
              </div>

              <div className="menu-group">
                <h4 className="group-title">Soporte</h4>
                <button className="menu-item">
                  <div className="item-icon"><LifeBuoy size={18} /></div>
                  <span>Reportar error en la App</span>
                  <ChevronRight size={16} className="item-arrow" />
                </button>
              </div>

              <button className="logout-btn" onClick={() => { logout(); onClose(); }}>
                <LogOut size={18} />
                <span>Cerrar Sesión</span>
              </button>
            </div>

            <div className="menu-footer">
              <p>Ciudadanía Alerta v1.0.4</p>
              <p>© 2026 Municipalidad Digital</p>
            </div>
          </motion.div>
        </>
      )}

      {/* Profile Edit Modal */}
      <AnimatePresence>
        {showProfileEdit && (
          <ProfileModal onClose={() => setShowProfileEdit(false)} />
        )}
      </AnimatePresence>

      <style>{`
        .menu-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(2px);
          z-index: 1000;
        }
        .user-menu-panel {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: 350px;
          max-width: 100%;
          z-index: 1001;
          display: flex;
          flex-direction: column;
          border-left: 1px solid var(--glass-border);
          box-shadow: -10px 0 30px rgba(0, 0, 0, 0.5);
          touch-action: pan-y;
        }

        @media (max-width: 500px) {
          .user-menu-panel {
            width: 100%;
          }
        }

        .menu-header {
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 16px;
          border-bottom: 1px solid var(--border);
        }
        .close-menu-btn {
          background: rgba(255, 255, 255, 0.05);
          border: none;
          color: var(--text-muted);
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }
        .menu-header h2 { font-size: 1.2rem; margin: 0; }
        
        .menu-content {
          flex: 1;
          overflow-y: auto;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 32px;
        }
        
        .profile-section {
          display: flex;
          align-items: center;
          gap: 16px;
          padding-bottom: 10px;
        }
        .profile-avatar {
          width: 56px;
          height: 56px;
          background: var(--primary);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          font-weight: 700;
          color: white;
          box-shadow: 0 8px 16px -4px rgba(99, 102, 241, 0.5);
        }
        .profile-info h3 { font-size: 1.1rem; margin: 0; color: var(--text-main); }
        .profile-info p { font-size: 0.85rem; color: var(--text-muted); margin: 0; }
        
        .menu-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .group-title {
          font-size: 0.75rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--text-muted);
          margin-bottom: 8px;
          padding-left: 4px;
        }
        
        .menu-item {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid transparent;
          padding: 12px 14px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          gap: 14px;
          color: var(--text-main);
          cursor: pointer;
          transition: all 0.2s;
          text-align: left;
        }
        .menu-item:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: var(--border);
        }
        .item-icon {
          width: 32px;
          height: 32px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary);
        }
        .menu-item span { flex: 1; font-size: 0.95rem; font-weight: 500; }
        .style-info { display: flex; flex-direction: column; flex: 1; }
        .style-info small { font-size: 0.65rem; color: var(--primary); font-weight: 800; }

        .item-arrow { color: var(--text-muted); opacity: 0.5; }
        
        .toggle-switch {
          width: 40px;
          height: 22px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          position: relative;
          transition: background 0.3s;
        }
        .toggle-switch::after {
          content: '';
          position: absolute;
          top: 3px;
          left: 3px;
          width: 16px;
          height: 16px;
          background: white;
          border-radius: 50%;
          transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .toggle-switch.active { background: var(--primary); }
        .toggle-switch.active::after { left: 21px; }
        
        .logout-btn {
          margin-top: auto;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: var(--danger);
          padding: 14px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          cursor: pointer;
          font-weight: 700;
          transition: all 0.2s;
        }
        .logout-btn:hover { background: var(--danger); color: white; }
        
        .menu-footer {
          padding: 24px;
          border-top: 1px solid var(--border);
          text-align: center;
        }
        .menu-footer p { font-size: 0.75rem; color: var(--text-muted); margin: 2px 0; }
      `}</style>
    </AnimatePresence>
  );
}
