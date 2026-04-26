import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, CreditCard, Phone, Mail, ArrowRight, ShieldCheck } from 'lucide-react';

export default function RegisterForm({ onRegister }) {
  const [formData, setFormData] = useState({
    name: '',
    rut: '',
    phone: '',
    email: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onRegister(formData);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="registration-container"
    >
      <div className="form-icon-header">
        <ShieldCheck size={48} className="icon-accent" />
      </div>

      <form onSubmit={handleSubmit} className="professional-form">
        <header className="form-header">
          <h2>Registro de Ciudadano</h2>
          <p>Tus reportes son más efectivos cuando podemos contactarte para validar la información.</p>
        </header>

        <div className="input-grid">
          <div className="input-group">
            <label><User size={16} /> Nombre Completo</label>
            <input 
              name="name"
              placeholder="Ej: Juan Pérez"
              value={formData.name} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="input-group">
            <label><CreditCard size={16} /> RUT</label>
            <input 
              name="rut"
              placeholder="12.345.678-9"
              value={formData.rut} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="input-group">
            <label><Phone size={16} /> Teléfono</label>
            <input 
              name="phone"
              type="tel"
              placeholder="+56 9 1234 5678"
              value={formData.phone} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="input-group">
            <label><Mail size={16} /> Correo Electrónico</label>
            <input 
              name="email"
              type="email"
              placeholder="correo@ejemplo.com"
              value={formData.email} 
              onChange={handleChange} 
              required 
            />
          </div>
        </div>

        <button type="submit" className="submit-btn">
          <span>Comenzar a Reportar</span>
          <ArrowRight size={18} />
        </button>

        <p className="hint">
          Sus datos están protegidos bajo la ley de privacidad y solo se usarán para fines de seguridad ciudadana.
        </p>
      </form>

      <style>{`
        .registration-container {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .form-icon-header {
          display: flex;
          justify-content: center;
          margin-bottom: -10px;
        }
        .icon-accent {
          color: var(--primary);
          filter: drop-shadow(0 0 10px rgba(99, 102, 241, 0.3));
        }
        .input-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        @media (max-width: 500px) {
          .input-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </motion.div>
  );
}
