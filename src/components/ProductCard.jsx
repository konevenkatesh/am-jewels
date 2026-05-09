import React, { useContext } from 'react';
import { Heart, Bookmark, Share2, Images } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { savedItems, toggleSave, likedItems, toggleLike, addToCart } = useContext(AppContext);
  const navigate = useNavigate();
  const isSaved = savedItems.includes(product.id);
  const isLiked = likedItems.includes(product.id);

  const displayImage = product.images && product.images.length > 0 ? product.images[0] : product.image;
  const hasMultipleImages = product.images && product.images.length > 1;

  const handleWhatsAppOrder = () => {
    const productUrl = `${window.location.origin}/product/${product.id}`;
    const message = `Hi AM Jewels, I'm interested in the ${product.title} (ID: ${product.id}). Price: ₹${product.price}.\n\nLink: ${productUrl}\n\nIs it available?`;
    const waNumber = '918247498686'; 
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  const stopPropagation = (e) => {
    e.stopPropagation();
  };

  return (
    <div className="product-card glass" onClick={handleCardClick} style={{ cursor: 'pointer' }}>
      <div className="card-image-wrapper">
        <img src={displayImage} alt={product.title} className="product-image" />
        {product.discount > 0 && (
          <span className="discount-badge">{product.discount}% OFF</span>
        )}
        {hasMultipleImages && (
          <span className="multiple-images-badge" style={{ position: 'absolute', bottom: '10px', left: '10px', background: 'rgba(0,0,0,0.6)', color: 'white', padding: '4px 8px', borderRadius: '12px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Images size={14} /> {product.images.length}
          </span>
        )}
        <div className="card-actions-top" onClick={stopPropagation} style={{ display: 'flex', gap: '8px' }}>
          <button className="action-btn" onClick={() => toggleLike(product.id)} style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '6px 10px', width: 'auto' }}>
            <Heart size={18} fill={isLiked ? "var(--accent-red)" : "none"} color={isLiked ? "var(--accent-red)" : "white"} />
            <span style={{ fontSize: '0.8rem', color: 'white', fontWeight: '500' }}>{product.globalLikes ? product.globalLikes + (isLiked ? 1 : 0) : ''}</span>
          </button>
          <button className="action-btn" onClick={() => toggleSave(product.id)} style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '6px 10px', width: 'auto' }}>
            <Bookmark size={18} fill={isSaved ? "var(--gold-primary)" : "none"} color={isSaved ? "var(--gold-primary)" : "white"} />
            <span style={{ fontSize: '0.8rem', color: 'white', fontWeight: '500' }}>{product.globalSaves ? product.globalSaves + (isSaved ? 1 : 0) : ''}</span>
          </button>
        </div>
      </div>
      <div className="card-content">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-desc">{product.description}</p>
        <div className="price-container">
          <span className="price">₹{product.price}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="original-price">₹{product.originalPrice}</span>
          )}
        </div>
        <div className="card-bottom-actions" onClick={stopPropagation} style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
          <button className="btn-secondary" onClick={() => addToCart(product)} style={{ flex: 1, padding: '10px 5px', fontSize: '0.9rem', textAlign: 'center' }}>
            Add to Cart
          </button>
          <button className="order-btn" onClick={handleWhatsAppOrder} style={{ flex: 1, padding: '10px 5px', fontSize: '0.9rem', marginTop: 0 }}>
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
