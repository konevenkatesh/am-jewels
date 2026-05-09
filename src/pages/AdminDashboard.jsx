import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Package, Heart, Bookmark, LayoutDashboard } from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { products } = useContext(AppContext);

  const totalProducts = products.length;
  const categories = [...new Set(products.map(p => p.category))];
  const totalCategories = categories.length;

  const totalLikes = products.reduce((sum, p) => sum + (p.globalLikes || 0), 0);
  const totalSaves = products.reduce((sum, p) => sum + (p.globalSaves || 0), 0);

  // Group by category for a quick stats view
  const categoryCount = categories.map(cat => ({
    name: cat,
    count: products.filter(p => p.category === cat).length
  }));

  // Top products
  const topLikedProduct = [...products].sort((a, b) => (b.globalLikes || 0) - (a.globalLikes || 0))[0];

  return (
    <div className="admin-dashboard">
      <div className="stats-grid">
        <div className="stat-card glass">
          <div className="stat-icon" style={{ background: 'var(--gold-glow)' }}><Package size={24} color="var(--gold-primary)" /></div>
          <div className="stat-details">
            <h3>{totalProducts}</h3>
            <p>Total Products</p>
          </div>
        </div>
        <div className="stat-card glass">
          <div className="stat-icon" style={{ background: 'rgba(255,255,255,0.1)' }}><LayoutDashboard size={24} color="white" /></div>
          <div className="stat-details">
            <h3>{totalCategories}</h3>
            <p>Active Categories</p>
          </div>
        </div>
        <div className="stat-card glass">
          <div className="stat-icon" style={{ background: 'rgba(211, 47, 47, 0.2)' }}><Heart size={24} color="var(--accent-red)" /></div>
          <div className="stat-details">
            <h3>{totalLikes}</h3>
            <p>Total Likes</p>
          </div>
        </div>
        <div className="stat-card glass">
          <div className="stat-icon" style={{ background: 'rgba(46, 125, 50, 0.2)' }}><Bookmark size={24} color="var(--accent-green)" /></div>
          <div className="stat-details">
            <h3>{totalSaves}</h3>
            <p>Total Saves</p>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-section glass">
          <h2>Inventory by Category</h2>
          <div className="category-list">
            {categoryCount.map(cat => (
              <div key={cat.name} className="category-row">
                <span>{cat.name}</span>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${(cat.count / totalProducts) * 100}%` }}></div>
                </div>
                <span>{cat.count} items</span>
              </div>
            ))}
          </div>
        </div>

        {topLikedProduct && (
          <div className="dashboard-section glass">
            <h2>Most Popular Item</h2>
            <div className="popular-item">
              <img src={topLikedProduct.images?.[0] || topLikedProduct.image} alt={topLikedProduct.title} />
              <div className="popular-info">
                <h4>{topLikedProduct.title}</h4>
                <p>₹{topLikedProduct.price}</p>
                <div className="popular-stats">
                  <span><Heart size={16} color="var(--accent-red)" /> {topLikedProduct.globalLikes}</span>
                  <span><Bookmark size={16} color="var(--gold-primary)" /> {topLikedProduct.globalSaves}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
