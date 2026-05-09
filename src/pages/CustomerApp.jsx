import React, { useContext, useState } from 'react';
import { Home, Bookmark, User, Search, ShoppingCart, Plus, Minus, Trash2, Sun, Moon, MapPin, Phone, Camera } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import './CustomerApp.css';

const CustomerApp = () => {
  const { products, savedItems, likedItems, cart, updateCartQuantity, removeFromCart, theme, toggleTheme } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(products.map(p => p.category))];

  let displayProducts = products;
  if (activeTab === 'saved') {
    displayProducts = products.filter(p => savedItems.includes(p.id));
  } else if (activeTab === 'profile') {
    displayProducts = products.filter(p => likedItems.includes(p.id));
  }

  const filteredProducts = displayProducts.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleBulkCheckout = () => {
    const totalAmount = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    let message = `Hi AM Jewels, I would like to place a bulk order:\n\n`;
    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.product.title} (ID: ${item.product.id})\n   Qty: ${item.quantity} x ₹${item.product.price} = ₹${item.quantity * item.product.price}\n   Link: ${window.location.origin}/product/${item.product.id}\n\n`;
    });
    message += `*Total Amount: ₹${totalAmount}*\n\nIs this order available?`;
    
    const waNumber = '918247498686'; 
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="customer-app">
      {/* Header */}
      <header className="customer-header glass">
        <div className="header-content" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img 
              src="/logo.jpg" 
              alt="AM Jewels Logo" 
              style={{ width: '34px', height: '34px', borderRadius: '50%', border: '2px solid var(--gold-primary)', objectFit: 'cover' }} 
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://ui-avatars.com/api/?name=A+J&background=D4AF37&color=fff&rounded=true'; }}
            />
            <div>
              <h1 className="brand-title text-gradient">AM Jewels</h1>
              <p className="brand-subtitle">Premium Immitation Jewellery</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <button onClick={toggleTheme} style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', padding: '8px', borderRadius: '50%', color: 'var(--text-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
        <div className="search-bar">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search jewelry..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        {activeTab === 'home' && (
          <div className="category-filters">
            {categories.map(cat => (
              <button 
                key={cat} 
                className={`category-pill ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="content-wrapper">
        {activeTab === 'saved' && (
          <h2 className="section-title">Your Saved Items</h2>
        )}
        {activeTab === 'profile' && (
          <div className="profile-dashboard">
            <h2 className="section-title">Your Profile</h2>
            <div className="profile-stats">
              <div className="stat-card">
                <h3>{products.filter(p => likedItems.includes(p.id)).length}</h3>
                <p>Liked Items</p>
              </div>
              <div className="stat-card">
                <h3>{products.filter(p => savedItems.includes(p.id)).length}</h3>
                <p>Saved Items</p>
              </div>
            </div>
            <h2 className="section-title" style={{ marginTop: '30px' }}>Items You Liked</h2>
          </div>
        )}
        
        {activeTab === 'cart' && (
          <div className="cart-dashboard">
            <h2 className="section-title">Your Shopping Cart</h2>
            {cart.length === 0 ? (
              <div className="empty-state">
                <p>Your cart is empty. Add items from the store!</p>
              </div>
            ) : (
              <div className="cart-content">
                <div className="cart-items">
                  {cart.map(item => {
                    const displayImage = item.product.images && item.product.images.length > 0 ? item.product.images[0] : item.product.image;
                    return (
                    <div key={item.product.id} className="cart-item glass">
                      <img src={displayImage || 'https://via.placeholder.com/100'} alt={item.product.title} className="cart-item-img" />
                      <div className="cart-item-details">
                        <h4>{item.product.title}</h4>
                        <p className="price">₹{item.product.price}</p>
                        <div className="quantity-controls">
                          <button onClick={() => updateCartQuantity(item.product.id, -1)}><Minus size={14}/></button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateCartQuantity(item.product.id, 1)}><Plus size={14}/></button>
                        </div>
                      </div>
                      <button className="remove-btn" onClick={() => removeFromCart(item.product.id)}>
                        <Trash2 size={20} />
                      </button>
                    </div>
                  )})}
                </div>
                <div className="cart-summary glass">
                  <h3>Order Summary</h3>
                  <div className="summary-row">
                    <span>Total Items</span>
                    <span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total Amount</span>
                    <span>₹{cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)}</span>
                  </div>
                  <button className="btn-primary full-width bulk-order-btn" onClick={handleBulkCheckout} style={{ marginTop: '15px' }}>
                    Checkout via WhatsApp
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab !== 'cart' && filteredProducts.length === 0 ? (
          <div className="empty-state">
            <p>No jewelry found.</p>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Footer Info */}
        <div id="contact-footer" className="store-footer glass" style={{ marginTop: '40px', padding: '25px 20px', borderRadius: '16px', textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '15px' }}>
            <img 
              src="/logo.jpg" 
              alt="AM Jewels" 
              style={{ width: '60px', height: '60px', borderRadius: '50%', border: '2px solid var(--gold-primary)', objectFit: 'cover' }} 
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://ui-avatars.com/api/?name=A+J&background=D4AF37&color=fff&rounded=true'; }}
            />
          </div>
          <h3 style={{ color: 'var(--gold-light)', marginBottom: '20px', fontSize: '1.4rem' }}>AM Jewels</h3>
          
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'center', gap: '12px', marginBottom: '15px', color: 'var(--text-secondary)' }}>
            <MapPin size={22} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--accent-red)' }} />
            <a href="https://maps.app.goo.gl/SaLWdsf3a1cfSN7m6" target="_blank" rel="noreferrer" style={{ textAlign: 'left', color: 'inherit', textDecoration: 'none', lineHeight: '1.4', fontSize: '0.95rem' }}>
              Near Siddheswara Swamy temple, Beside paris shoe mart,<br/>Clock tower, Bus stand road, Amalapuram 533201
            </a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '25px', color: 'var(--text-secondary)' }}>
            <Phone size={20} style={{ color: 'var(--gold-primary)' }} />
            <a href="tel:08247498686" style={{ color: 'inherit', textDecoration: 'none', fontSize: '1.05rem', fontWeight: '500' }}>082474 98686</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <a href="https://www.instagram.com/amjewels_in/" target="_blank" rel="noreferrer" className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 24px', borderRadius: '30px', fontSize: '1rem' }}>
              <Camera size={20} /> Follow on Instagram
            </a>
          </div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="bottom-nav glass">
        <button 
          className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => setActiveTab('home')}
        >
          <Home size={24} />
          <span>Home</span>
        </button>
        <button 
          className={`nav-item ${activeTab === 'saved' ? 'active' : ''}`}
          onClick={() => setActiveTab('saved')}
        >
          <Bookmark size={24} />
          <span>Saved</span>
          {savedItems.length > 0 && (
            <span className="nav-badge">{savedItems.length}</span>
          )}
        </button>
        <button 
          className={`nav-item ${activeTab === 'cart' ? 'active' : ''}`}
          onClick={() => setActiveTab('cart')}
        >
          <ShoppingCart size={24} />
          <span>Cart</span>
          {cart.length > 0 && (
            <span className="nav-badge">{cart.reduce((acc, item) => acc + item.quantity, 0)}</span>
          )}
        </button>
        <button 
          className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          <User size={24} />
          <span>Profile</span>
        </button>
      </nav>
    </div>
  );
};

export default CustomerApp;
