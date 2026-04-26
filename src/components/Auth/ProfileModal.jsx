import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, CreditCard, Phone, Mail, Save, X } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export default function ProfileModal({ onClose }) {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    rut: '',
    phone: '',
    email: ''
  });
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({ ...user });
    }
  }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateUser(formData);
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      onClose();
    }, 1500);
  };

  const handleChange = (e) => {
    let value = e.target.value;
    
    // Simple RUT formatting simulation
    if (e.target.name === 'rut') {
      value = value.replace(/[^0-9kK]/g, '');
      if (value.length > 1) {
        const dv = value.slice(-1);
        const body = value.slice(0, -1);
        value = `${body}-${dv}`;
      }
    }
    
    setFormData({ ...formData, [e.target.name]: value });
  };

  return (
    <div className="modal-overlay">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="modal-content glass profile-modal"
      >
        <button className="modal-close" onClick={onClose}><X /></button>
        
        <form onSubmit={handleSubmit} className="professional-form">
          <header className="form-header">
            <h2>Mi Perfil Ciudadano</h2>
            <p>Mantén tus datos actualizados para una mejor gestión de tus reportes.</p>
          </header>

          <div className="input-grid">
            <div className="input-group">
              <label><User size={16} /> Nombre Completo</label>
              <input 
                name="name"
                value={formData.name} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="input-group">
              <label><CreditCard size={16} /> RUT</label>
              <input 
                name="rut"
                value={formData.rut} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="input-group">
              <label><Phone size={16} /> Teléfono</label>
              <input 
                name="phone"
                value={formData.phone} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="input-group">
              <label><Mail size={16} /> Correo Electrónico</label>
              <input 
                name="email"
                value={formData.email} 
                onChange={handleChange} 
                required 
              />
            </div>
          </div>

          <button type="submit" className="submit-btn" disabled={success}>
            {success ? (
              <span>¡Cambios Guardados!</span>
            ) : (
              <>
                <Save size={18} />
                <span>Guardar Cambios</span>
              </>
            )}
          </button>
        </form>
      </motion.div>

      <style>{`
        .profile-modal {
          max-width: 500px;
        }
        .input-grid {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
      `}</style>
    </div>
  );
}
