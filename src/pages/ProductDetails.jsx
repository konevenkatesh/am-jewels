import React, { useContext, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { Heart, Bookmark, Share2, ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, savedItems, toggleSave, likedItems, toggleLike, addToCart } = useContext(AppContext);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <button className="btn-primary" onClick={() => navigate('/')}>Return to Store</button>
      </div>
    );
  }

  const images = product.images && product.images.length > 0 ? product.images : (product.image ? [product.image] : []);
  const isSaved = savedItems.includes(product.id);
  const isLiked = likedItems.includes(product.id);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleWhatsAppOrder = () => {
    const productUrl = window.location.href;
    const message = `Hi AM Jewels, I'm interested in the ${product.title} (ID: ${product.id}). Price: ₹${product.price}.\n\nLink: ${productUrl}\n\nIs it available?`;
    const waNumber = '918247498686'; 
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="product-details-page">
      <nav className="details-nav glass">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={24} />
        </button>
        <h2>Product Details</h2>
        <div className="nav-actions" style={{ display: 'flex', gap: '10px' }}>
          <button className="action-btn" onClick={() => toggleLike(product.id)} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Heart size={24} fill={isLiked ? "var(--accent-red)" : "none"} color={isLiked ? "var(--accent-red)" : "var(--text-primary)"} />
            <span style={{ fontSize: '1rem', fontWeight: 'bold' }}>{product.globalLikes ? product.globalLikes + (isLiked ? 1 : 0) : ''}</span>
          </button>
          <button className="action-btn" onClick={() => toggleSave(product.id)} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Bookmark size={24} fill={isSaved ? "var(--gold-primary)" : "none"} color={isSaved ? "var(--gold-primary)" : "var(--text-primary)"} />
            <span style={{ fontSize: '1rem', fontWeight: 'bold' }}>{product.globalSaves ? product.globalSaves + (isSaved ? 1 : 0) : ''}</span>
          </button>
        </div>
      </nav>

      <div className="product-details-container">
        <div className="product-image-gallery">
          <div className="main-image-container">
            {images.length > 1 && (
              <button className="carousel-btn left" onClick={prevImage}><ChevronLeft size={30} /></button>
            )}
            <img src={images[currentImageIndex] || 'https://via.placeholder.com/400'} alt={product.title} className="main-image" />
            {images.length > 1 && (
              <button className="carousel-btn right" onClick={nextImage}><ChevronRight size={30} /></button>
            )}
            {product.discount > 0 && (
              <span className="discount-badge">{product.discount}% OFF</span>
            )}
          </div>
          
          {images.length > 1 && (
            <div className="thumbnail-list">
              {images.map((img, idx) => (
                <div 
                  key={idx} 
                  className={`thumbnail-item ${idx === currentImageIndex ? 'active' : ''}`}
                  onClick={() => setCurrentImageIndex(idx)}
                >
                  <img src={img} alt={`${product.title} view ${idx + 1}`} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="product-info-panel glass">
          <h1 className="product-title">{product.title}</h1>
          <div className="price-container large">
            <span className="price">₹{product.price}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="original-price">₹{product.originalPrice}</span>
            )}
          </div>
          
          <div className="product-category">
            <span className="category-tag">{product.category}</span>
          </div>

          <div className="product-description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          <div style={{ display: 'flex', gap: '15px', marginTop: 'auto' }}>
            <button className="btn-secondary full-width order-btn-large" onClick={() => addToCart(product)} style={{ flex: 1 }}>
              Add to Cart
            </button>
            <button className="btn-primary full-width order-btn-large" onClick={handleWhatsAppOrder} style={{ flex: 1 }}>
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
