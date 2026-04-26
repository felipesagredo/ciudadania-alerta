import { useAlerts } from '../../hooks/useAlerts';
import { useGeoLocation } from '../../hooks/useGeoLocation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Volume2, Trash2, AlertTriangle, ShieldAlert, Clock, 
  MapPin, Camera, Video, Mic, ChevronRight, Filter, ThumbsUp, CheckCircle 
} from 'lucide-react';
import { useState } from 'react';

const iconMap = {
  ruido: Volume2,
  basura: Trash2,
  peligro: AlertTriangle,
  robo: ShieldAlert,
};

const colorMap = {
  ruido: '#6366f1',
  basura: '#10b981',
  peligro: '#ef4444',
  robo: '#f59e0b',
};

// Helper for distance in KM
const getDistance = (lat1, lon1, lat2, lon2) => {
  if (!lat1 || !lon1 || !lat2 || !lon2) return null;
  const R = 6371; // Radius of the earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2); 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)); 
  return R * c;
};

export default function AlertList() {
  const { alerts, loading, verifyAlert, resolveAlert } = useAlerts();
  const { position } = useGeoLocation();
  const [filter, setFilter] = useState('all');

  const filteredAlerts = filter === 'all' 
    ? alerts 
    : alerts.filter(a => a.type === filter);

  if (loading) return (
    <div className="list-loading">
      {[1, 2, 3, 4].map(i => (
        <div key={i} className="skeleton-item glass" />
      ))}
    </div>
  );

  return (
    <div className="alert-list-container">
      {/* Quick Filter Chips */}
      <div className="filter-scroll">
        <button 
          className={`filter-chip ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          Todos
        </button>
        {Object.keys(iconMap).map(type => (
          <button 
            key={type}
            className={`filter-chip ${filter === type ? 'active' : ''}`}
            onClick={() => setFilter(type)}
            style={{ '--chip-accent': colorMap[type] }}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      <div className="alert-feed">
        <AnimatePresence mode="popLayout">
          {filteredAlerts.slice().reverse().map((alert, index) => {
            const Icon = iconMap[alert.type] || AlertTriangle;
            const dist = position ? getDistance(position.lat, position.lng, alert.lat, alert.lng) : null;
            
            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                className={`alert-card-premium glass ${alert.status === 'resolved' ? 'is-resolved' : ''}`}
              >
                {alert.status === 'resolved' && (
                  <div className="resolved-banner">
                    <CheckCircle size={12} />
                    <span>RESUELTO</span>
                  </div>
                )}
                <div className="card-accent-bar" style={{ backgroundColor: alert.status === 'resolved' ? 'var(--success)' : colorMap[alert.type] }} />
                
                <div className="card-main">
                  <div className="card-left">
                    <div className="type-icon-wrapper" style={{ color: colorMap[alert.type], backgroundColor: `${colorMap[alert.type]}15` }}>
                      <Icon size={22} />
                    </div>
                  </div>

                  <div className="card-body">
                    <div className="card-header">
                      <div className="header-top">
                        <span className="type-label">{alert.type.toUpperCase()}</span>
                        <div className="time-dist">
                          {dist !== null && (
                            <span className="dist-tag">
                              <MapPin size={10} /> {dist < 1 ? `${(dist * 1000).toFixed(0)}m` : `${dist.toFixed(1)}km`}
                            </span>
                          )}
                          <span className="time-tag">
                            <Clock size={10} /> {new Date(alert.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                      <h3 className="alert-title">{alert.description}</h3>
                    </div>

                    <div className="card-footer">
                      <div className="reporter-info">
                        <div className="avatar-mini">{alert.reporter.charAt(0)}</div>
                        <span>{alert.reporter}</span>
                      </div>
                      
                      <div className="card-actions-right">
                        {alert.media && alert.media.length > 0 && (
                          <div className="media-preview-icons">
                            {alert.media.some(m => m.type === 'image') && <Camera size={14} />}
                            {alert.media.some(m => m.type === 'video') && <Video size={14} />}
                            {alert.media.some(m => m.type === 'audio') && <Mic size={14} />}
                            <span className="media-count">+{alert.media.length}</span>
                          </div>
                        )}

                        <button 
                          className={`verify-btn ${alert.isVerifiedByUser ? 'verified' : ''}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            verifyAlert(alert.id);
                          }}
                          disabled={alert.isVerifiedByUser || alert.status === 'resolved'}
                        >
                          <ThumbsUp size={14} />
                          <span>{alert.verifications || 0}</span>
                        </button>

                        <button 
                          className={`resolve-btn ${alert.isResolvedByUser ? 'resolved' : ''}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            resolveAlert(alert.id);
                          }}
                          disabled={alert.isResolvedByUser}
                        >
                          <CheckCircle size={14} />
                          <span>{alert.resolvedCount || 0}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="card-action">
                    <ChevronRight size={18} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredAlerts.length === 0 && (
          <div className="empty-state">
            <Filter size={40} />
            <p>No hay reportes de este tipo aún.</p>
          </div>
        )}
      </div>

      <style>{`
        .alert-list-container {
          display: flex;
          flex-direction: column;
          gap: 12px;
          height: 100%;
          padding-top: 10px;
        }

        .filter-scroll {
          display: flex;
          gap: 10px;
          overflow-x: auto;
          padding: 0 20px 15px;
          scrollbar-width: none;
          flex-shrink: 0;
        }
        .filter-scroll::-webkit-scrollbar { display: none; }

        .filter-chip {
          padding: 10px 20px;
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--glass-border);
          color: var(--text-muted);
          font-size: 0.85rem;
          font-weight: 600;
          white-space: nowrap;
          cursor: pointer;
          transition: all 0.2s;
        }
        .filter-chip.active {
          background: var(--chip-accent, var(--primary));
          border-color: var(--chip-accent, var(--primary));
          color: white;
          box-shadow: 0 4px 12px -2px var(--chip-accent, var(--primary));
        }

        .alert-feed {
          display: flex;
          flex-direction: column;
          gap: 14px;
          padding: 0 10px 20px;
        }

        .alert-card-premium {
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          display: flex;
          border: 1px solid var(--border);
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
        }
        .alert-card-premium:hover {
          transform: translateY(-2px);
          border-color: var(--primary);
          background: rgba(255, 255, 255, 0.05);
        }

        .card-accent-bar {
          width: 4px;
          height: 100%;
        }

        .card-main {
          flex: 1;
          display: flex;
          padding: 16px;
          gap: 12px;
          align-items: flex-start;
        }

        .type-icon-wrapper {
          width: 44px;
          height: 44px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .card-body {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .header-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 4px;
        }

        .type-label {
          font-size: 0.65rem;
          font-weight: 900;
          letter-spacing: 1px;
          color: var(--text-muted);
        }

        .time-dist {
          display: flex;
          gap: 8px;
        }

        .dist-tag, .time-tag {
          font-size: 0.65rem;
          font-weight: 700;
          color: var(--text-muted);
          display: flex;
          align-items: center;
          gap: 4px;
          background: rgba(255, 255, 255, 0.05);
          padding: 2px 6px;
          border-radius: 6px;
        }

        .dist-tag { color: var(--primary); background: rgba(99, 102, 241, 0.1); }

        .alert-title {
          font-size: 1rem;
          font-weight: 600;
          color: var(--text-main);
          line-height: 1.4;
          margin: 0;
        }

        .card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 4px;
        }

        .reporter-info {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .avatar-mini {
          width: 20px;
          height: 20px;
          border-radius: 6px;
          background: var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 0.6rem;
          color: var(--text-main);
        }

        .media-preview-icons {
          display: flex;
          align-items: center;
          gap: 6px;
          color: var(--primary);
          background: rgba(99, 102, 241, 0.05);
          padding: 4px 8px;
          border-radius: 8px;
        }

        .card-actions-right {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .verify-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border);
          color: var(--text-muted);
          padding: 4px 10px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          transition: all 0.2s;
          font-weight: 700;
          font-size: 0.75rem;
        }
        .verify-btn:hover {
          background: rgba(16, 185, 129, 0.1);
          border-color: var(--success);
          color: var(--success);
        }
        .verify-btn.verified {
          background: var(--success);
          border-color: var(--success);
          color: white;
          cursor: default;
        }

        .resolve-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border);
          color: var(--text-muted);
          padding: 4px 10px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          transition: all 0.2s;
          font-weight: 700;
          font-size: 0.75rem;
        }
        .resolve-btn:hover {
          background: rgba(16, 185, 129, 0.1);
          border-color: var(--success);
          color: var(--success);
        }
        .resolve-btn.resolved {
          background: var(--success);
          border-color: var(--success);
          color: white;
          cursor: default;
        }

        .is-resolved {
          opacity: 0.7;
          filter: grayscale(0.5);
        }
        .is-resolved:hover {
          opacity: 0.9;
          filter: grayscale(0);
        }

        .resolved-banner {
          position: absolute;
          top: 0;
          right: 40px;
          background: var(--success);
          color: white;
          padding: 2px 10px;
          font-size: 0.6rem;
          font-weight: 900;
          border-radius: 0 0 10px 10px;
          display: flex;
          align-items: center;
          gap: 4px;
          z-index: 5;
          box-shadow: 0 4px 10px rgba(0,0,0,0.2);
        }

        .media-count {
          font-size: 0.65rem;
          font-weight: 800;
        }

        .card-action {
          align-self: center;
          color: var(--text-muted);
          opacity: 0.3;
        }

        .skeleton-item { height: 100px; border-radius: 24px; }
      `}</style>
    </div>
  );
}
