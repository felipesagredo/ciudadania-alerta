import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, CreditCard, Phone, Mail, ArrowRight, ShieldCheck, LogIn } from 'lucide-react';

export default function RegisterForm({ onRegister, initialMode = 'register' }) {
  const [isLogin, setIsLogin] = useState(initialMode === 'login');
  const [formData, setFormData] = useState({
    name: '',
    rut: '',
    phone: '',
    email: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // En una app real aquí validaríamos contra el backend
    // Para el demo, si es login, inventamos un nombre si no existe
    const submissionData = isLogin ? {
      ...formData,
      name: formData.name || 'Ciudadano Recurrente'
    } : formData;
    
    onRegister(submissionData);
  };

  const handleChange = (e) => {
    let value = e.target.value;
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
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="registration-container"
    >
      <div className="form-icon-header">
        {isLogin ? (
          <LogIn size={48} className="icon-accent" />
        ) : (
          <ShieldCheck size={48} className="icon-accent" />
        )}
      </div>

      <form onSubmit={handleSubmit} className="professional-form">
        <header className="form-header">
          <h2>{isLogin ? 'Iniciar Sesión' : 'Registro de Ciudadano'}</h2>
          <p>
            {isLogin 
              ? 'Ingresa tus credenciales para continuar reportando en tu sector.' 
              : 'Tus reportes son más efectivos cuando podemos contactarte para validar la información.'}
          </p>
        </header>

        <div className="input-grid">
          {!isLogin && (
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
          )}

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

          {!isLogin && (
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
          )}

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
          <span>{isLogin ? 'Entrar' : 'Comenzar a Reportar'}</span>
          <ArrowRight size={18} />
        </button>

        <div className="auth-toggle">
          <span>{isLogin ? '¿No tienes cuenta?' : '¿Ya tienes una cuenta?'}</span>
          <button type="button" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'Regístrate aquí' : 'Inicia sesión'}
          </button>
        </div>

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
        .auth-toggle {
          display: flex;
          justify-content: center;
          gap: 8px;
          font-size: 0.85rem;
          margin-top: 10px;
        }
        .auth-toggle button {
          background: none;
          border: none;
          color: var(--primary);
          font-weight: 700;
          cursor: pointer;
          text-decoration: underline;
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
