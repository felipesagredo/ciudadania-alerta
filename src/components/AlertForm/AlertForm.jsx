import { useState, useRef } from 'react';
import { useGeoLocation } from '../../hooks/useGeoLocation';
import { useAlerts } from '../../hooks/useAlerts';
import { useAuth } from '../../hooks/useAuth';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Volume2, Trash2, AlertTriangle, ShieldAlert, User, 
  MessageSquare, Send, CheckCircle, Camera, Video, Mic, Paperclip, X 
} from 'lucide-react';

const alertTypes = [
  { value: 'ruido', label: 'Ruido', icon: Volume2, color: '#6366f1' },
  { value: 'basura', label: 'Basura', icon: Trash2, color: '#10b981' },
  { value: 'peligro', label: 'Peligro', icon: AlertTriangle, color: '#ef4444' },
  { value: 'robo', label: 'Robo', icon: ShieldAlert, color: '#f59e0b' },
];

export default function AlertForm({ onSuccess }) {
  const { position, error: geoError } = useGeoLocation();
  const { reportAlert } = useAlerts();
  const { user } = useAuth();
  
  const [type, setType] = useState('ruido');
  const [description, setDescription] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const fileInputRef = useRef(null);

  const handleFileSelect = (mediaType) => {
    // Simulación de selección de archivo
    const newAttachment = {
      id: Math.random().toString(36).substr(2, 5),
      type: mediaType,
      name: `${mediaType}_demo_${attachments.length + 1}.bin`
    };
    setAttachments([...attachments, newAttachment]);
  };

  const removeAttachment = (id) => {
    setAttachments(attachments.filter(a => a.id !== id));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!position) return;
    
    setIsSubmitting(true);
    await reportAlert({
      type,
      description,
      lat: position.lat,
      lng: position.lng,
      reporter: user?.name || 'Ciudadano Anónimo',
      media: attachments.map(a => ({ type: a.type, url: '#' }))
    });
    
    setIsSubmitting(false);
    setSubmitted(true);
    setTimeout(() => {
      if (onSuccess) onSuccess();
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="form-success">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="success-icon">
          <CheckCircle size={64} color="var(--success)" />
        </motion.div>
        <h2>Reporte Enviado</h2>
        <p>Gracias por contribuir a la seguridad de tu comunidad.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="professional-form">
      <header className="form-header">
        <h2>Nueva Alerta</h2>
        <p>Reporta el incidente y adjunta evidencia multimedia si es posible.</p>
      </header>

      <div className="type-grid">
        {alertTypes.map(opt => (
          <button
            key={opt.value}
            type="button"
            className={`type-card ${type === opt.value ? 'active' : ''}`}
            onClick={() => setType(opt.value)}
            style={{ '--accent': opt.color }}
          >
            <opt.icon size={24} />
            <span>{opt.label}</span>
          </button>
        ))}
      </div>

      <div className="input-group">
        <label><MessageSquare size={16} /> Descripción</label>
        <textarea 
          placeholder="Describe lo que ocurre..."
          value={description} 
          onChange={e => setDescription(e.target.value)} 
          required 
        />
      </div>

      <div className="media-upload-section">
        <label className="section-label"><Paperclip size={16} /> Evidencia Multimedia</label>
        <div className="media-buttons">
          <button type="button" className="media-btn" onClick={() => handleFileSelect('image')}>
            <Camera size={20} />
            <span>Foto</span>
          </button>
          <button type="button" className="media-btn" onClick={() => handleFileSelect('video')}>
            <Video size={20} />
            <span>Video</span>
          </button>
          <button type="button" className="media-btn" onClick={() => handleFileSelect('audio')}>
            <Mic size={20} />
            <span>Audio</span>
          </button>
        </div>

        <AnimatePresence>
          {attachments.length > 0 && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="attachments-list"
            >
              {attachments.map(file => (
                <div key={file.id} className="attachment-tag glass">
                  {file.type === 'image' && <Camera size={14} />}
                  {file.type === 'video' && <Video size={14} />}
                  {file.type === 'audio' && <Mic size={14} />}
                  <span>{file.name}</span>
                  <button type="button" onClick={() => removeAttachment(file.id)}>
                    <X size={14} />
                  </button>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="user-confirmed glass">
        <User size={16} />
        <span>Reportando como: <b>{user?.name}</b></span>
      </div>

      <button type="submit" className="submit-btn" disabled={!position || isSubmitting}>
        {isSubmitting ? (
          <span className="loader-small" />
        ) : (
          <>
            <Send size={18} />
            <span>Enviar Reporte</span>
          </>
        )}
      </button>

      {!position && !geoError && <p className="hint">Esperando ubicación...</p>}
      {geoError && <p className="error-text">{geoError}</p>}

      <style>{`
        .type-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
        .type-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border);
          padding: 15px 5px;
          border-radius: 16px;
          color: var(--text-muted);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          transition: all 0.3s;
        }
        .type-card.active {
          background: var(--accent);
          border-color: var(--accent);
          color: white;
          box-shadow: 0 10px 20px -5px var(--accent);
          transform: translateY(-2px);
        }
        .type-card span { font-size: 0.75rem; font-weight: 700; }

        .media-upload-section { display: flex; flex-direction: column; gap: 12px; }
        .section-label { font-size: 0.85rem; font-weight: 600; color: var(--text-muted); display: flex; align-items: center; gap: 8px; }
        
        .media-buttons { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
        .media-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 1px dashed var(--border);
          padding: 12px;
          border-radius: 12px;
          color: var(--text-muted);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .media-btn:hover { background: rgba(255, 255, 255, 0.1); border-color: var(--primary); color: var(--primary); }
        .media-btn span { font-size: 0.7rem; font-weight: 600; }

        .attachments-list { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 5px; }
        .attachment-tag {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 10px;
          border-radius: 8px;
          font-size: 0.75rem;
          background: rgba(99, 102, 241, 0.1) !important;
          border: 1px solid rgba(99, 102, 241, 0.2) !important;
          color: var(--primary);
        }
        .attachment-tag button { background: transparent; border: none; color: var(--danger); cursor: pointer; display: flex; }

        .user-confirmed { display: flex; align-items: center; gap: 12px; padding: 14px 18px; border-radius: 16px; font-size: 0.9rem; color: var(--text-muted); background: rgba(255, 255, 255, 0.05); }
        .user-confirmed b { color: var(--text-main); }
        
        .form-success { text-align: center; padding: 30px; }
        .loader-small { width: 20px; height: 20px; border: 2px solid rgba(255,255,255,0.3); border-top-color: white; border-radius: 50%; animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }

        @media (max-width: 400px) {
          .type-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </form>
  );
}
