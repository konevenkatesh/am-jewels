import React, { useContext, useState } from 'react';
import { PlusCircle, Edit2, Trash2, X } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import './InventoryManager.css';

const InventoryManager = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useContext(AppContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const initialFormState = {
    title: '',
    description: '',
    price: '',
    originalPrice: '',
    discount: '',
    images: [],
    category: ''
  };

  const [formData, setFormData] = useState(initialFormState);

  const [imageUrlInput, setImageUrlInput] = useState('');

  const openModal = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        ...item,
        images: item.images && item.images.length > 0 ? item.images : (item.image ? [item.image] : [])
      });
    } else {
      setEditingItem(null);
      setFormData(initialFormState);
    }
    setImageUrlInput('');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    setFormData(initialFormState);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let newData = { ...formData, [name]: value };
    
    if (name === 'originalPrice' || name === 'discount') {
      const orig = name === 'originalPrice' ? Number(value) : Number(newData.originalPrice);
      const disc = name === 'discount' ? Number(value) : Number(newData.discount);
      if (orig > 0) {
        const calculatedPrice = orig - (orig * ((disc || 0) / 100));
        newData.price = Math.round(calculatedPrice).toString();
      }
    }
    
    setFormData(newData);
  };

  const categories = [...new Set(products.map(p => p.category))];

  const handleAddImageUrl = () => {
    if (imageUrlInput.trim()) {
      setFormData({ ...formData, images: [...formData.images, imageUrlInput.trim()] });
      setImageUrlInput('');
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, images: [...formData.images, reader.result] });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = (index) => {
    const newImages = [...formData.images];
    newImages.splice(index, 1);
    setFormData({ ...formData, images: newImages });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const productData = {
      ...formData,
      image: formData.images.length > 0 ? formData.images[0] : '', // Fallback for primary image
      price: Number(formData.price),
      originalPrice: formData.originalPrice ? Number(formData.originalPrice) : null,
      discount: formData.discount ? Number(formData.discount) : 0,
    };

    if (editingItem) {
      updateProduct(productData);
    } else {
      addProduct(productData);
    }
    closeModal();
  };

  return (
    <div className="inventory-manager">
      <div className="inventory-header">
        <button className="btn-primary" onClick={() => openModal()}>
          <PlusCircle size={18} />
          <span>Add New Item</span>
        </button>
      </div>

      <div className="inventory-list glass">
        {products.map(product => {
          const displayImage = product.images && product.images.length > 0 ? product.images[0] : product.image;
          return (
          <div key={product.id} className="inventory-item">
            <img src={displayImage || 'https://via.placeholder.com/100'} alt={product.title} className="item-thumbnail" />
            <div className="item-details">
              <h4>{product.title}</h4>
              <p className="item-price">₹{product.price}</p>
            </div>
            <div className="item-actions">
              <button className="btn-icon" onClick={() => openModal(product)}>
                <Edit2 size={18} />
              </button>
              <button className="btn-icon btn-danger" onClick={() => deleteProduct(product.id)}>
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        )})}
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content glass">
            <button className="modal-close" onClick={closeModal}>
              <X size={24} />
            </button>
            <h2>{editingItem ? 'Edit Item' : 'Add New Item'}</h2>
            
            <form onSubmit={handleSubmit} className="inventory-form">
              <div className="form-group">
                <label>Title</label>
                <input type="text" name="title" value={formData.title} onChange={handleInputChange} required />
              </div>
              
              <div className="form-group">
                <label>Description</label>
                <textarea name="description" value={formData.description} onChange={handleInputChange} rows="3" required></textarea>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Price (₹)</label>
                  <input type="number" name="price" value={formData.price} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                  <label>Original Price (₹)</label>
                  <input type="number" name="originalPrice" value={formData.originalPrice} onChange={handleInputChange} />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Discount (%)</label>
                  <input type="number" name="discount" value={formData.discount} onChange={handleInputChange} />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <input type="text" name="category" list="category-options" value={formData.category} onChange={handleInputChange} required placeholder="Select or type new..." />
                  <datalist id="category-options">
                    {categories.map(cat => (
                      <option key={cat} value={cat} />
                    ))}
                  </datalist>
                </div>
              </div>

              <div className="form-group">
                <label>Images</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <input 
                      type="text" 
                      value={imageUrlInput} 
                      onChange={(e) => setImageUrlInput(e.target.value)} 
                      placeholder="Enter Image URL" 
                      style={{ flex: 1 }}
                    />
                    <button type="button" className="btn-secondary" onClick={handleAddImageUrl}>Add URL</button>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '0.9rem', color: '#666' }}>OR UPLOAD</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} style={{ fontSize: '0.9rem' }} />
                  </div>
                  
                  {formData.images.length > 0 && (
                    <div className="image-preview-gallery">
                      {formData.images.map((img, idx) => (
                        <div key={idx} className="preview-item">
                          <img src={img} alt={`Preview ${idx + 1}`} />
                          <button type="button" className="remove-img-btn" onClick={() => handleRemoveImage(idx)}>
                            <X size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <button type="submit" className="btn-primary full-width">
                {editingItem ? 'Save Changes' : 'Add Item'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryManager;
