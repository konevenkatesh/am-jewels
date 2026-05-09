import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Lock, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './AdminLogin.css';

const AdminLogin = () => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const { loginAdmin } = useContext(AppContext);
  const navigate = useNavigate();

  const handlePinChange = (e) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 4) {
      setPin(value);
      setError(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loginAdmin(pin)) {
      // Login successful, App.jsx routing will automatically handle the switch
    } else {
      setError(true);
      setPin('');
    }
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-box glass">
        <button className="back-to-store" onClick={() => navigate('/')}>
          <ArrowLeft size={20} /> Storefront
        </button>
        
        <div className="login-icon">
          <Lock size={40} color="var(--gold-primary)" />
        </div>
        <h2>Admin Access</h2>
        <p>Enter your 4-digit security PIN</p>
        
        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="password"
            pattern="[0-9]*"
            inputMode="numeric"
            value={pin}
            onChange={handlePinChange}
            placeholder="••••"
            className={`pin-input ${error ? 'error' : ''}`}
            autoFocus
          />
          {error && <span className="error-text">Incorrect PIN. Try again.</span>}
          <button type="submit" className="btn-primary login-btn" disabled={pin.length < 4}>
            Unlock
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
