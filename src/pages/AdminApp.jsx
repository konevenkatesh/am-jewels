import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Settings, LogOut, LayoutDashboard, Home } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import InventoryManager from '../components/InventoryManager';
import AdminDashboard from './AdminDashboard';
import './AdminApp.css';

const AdminApp = () => {
  const { products, logoutAdmin } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('dashboard');
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutAdmin();
  };

  return (
    <div className="admin-app">
      {/* Admin Sidebar / Bottom Nav (Mobile) */}
      <nav className="admin-nav glass">
        <div className="admin-brand">
          <h2>AM Jewels Admin</h2>
        </div>
        <div className="admin-nav-links">
          <button 
            className="admin-nav-item"
            onClick={() => navigate('/')}
          >
            <Home size={20} />
            <span>Storefront</span>
          </button>
          <button 
            className={`admin-nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </button>
          <button 
            className={`admin-nav-item ${activeTab === 'inventory' ? 'active' : ''}`}
            onClick={() => setActiveTab('inventory')}
          >
            <Package size={20} />
            <span>Inventory</span>
          </button>
          <button className="admin-nav-item">
            <Settings size={20} />
            <span>Settings</span>
          </button>
        </div>
        <button className="admin-logout" onClick={handleLogout}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </nav>

      {/* Admin Content */}
      <main className="admin-content">
        <header className="admin-header">
          <div>
            <h1 className="admin-title">
              {activeTab === 'dashboard' ? 'Dashboard Overview' : 'Inventory Management'}
            </h1>
            <p className="admin-subtitle">Total Items: {products.length}</p>
          </div>
        </header>

        {activeTab === 'dashboard' ? <AdminDashboard /> : <InventoryManager />}
      </main>
    </div>
  );
};

export default AdminApp;
