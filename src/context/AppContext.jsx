import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

const initialProducts = [
  {
    id: '1',
    title: 'Antique Lakshmi Coin Necklace',
    description: 'Premium 1-gram gold finish necklace with intricate Lakshmi motifs.',
    price: 3500,
    originalPrice: 4000,
    discount: 12,
    image: '/images/item4.jpeg',
    category: 'Necklaces',
    globalLikes: 342,
    globalSaves: 89
  },
  {
    id: '2',
    title: 'Ruby Emerald Matte Choker',
    description: 'Elegant choker set featuring ruby and emerald stones with matte gold finish.',
    price: 2800,
    originalPrice: 3200,
    discount: 12,
    image: '/images/item2.jpeg',
    category: 'Chokers',
    globalLikes: 512,
    globalSaves: 145
  },
  {
    id: '3',
    title: 'Traditional Temple Belt',
    description: 'Beautiful waist belt (Vaddanam) with temple jewelry design.',
    price: 4500,
    originalPrice: 5000,
    discount: 10,
    image: '/images/item1.jpeg',
    category: 'Belts',
    globalLikes: 218,
    globalSaves: 56
  },
  {
    id: '4',
    title: 'Bridal Haram Set',
    description: 'Long traditional haram set suitable for bridal wear.',
    price: 5200,
    originalPrice: 6000,
    discount: 13,
    image: '/images/item3.jpeg',
    category: 'Necklaces',
    globalLikes: 489,
    globalSaves: 210
  }
];

export const AppProvider = ({ children }) => {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('ambica_products');
    let parsedProducts = saved ? JSON.parse(saved) : initialProducts;
    
    // Ensure all products have an images array and mock global counts
    parsedProducts = parsedProducts.map(p => ({
      ...p,
      images: p.images && p.images.length > 0 ? p.images : (p.image ? [p.image] : []),
      globalLikes: p.globalLikes || Math.floor(Math.random() * 500) + 50,
      globalSaves: p.globalSaves || Math.floor(Math.random() * 200) + 20
    }));
    
    return parsedProducts;
  });

  const [savedItems, setSavedItems] = useState(() => {
    const saved = localStorage.getItem('ambica_saved');
    return saved ? JSON.parse(saved) : [];
  });

  const [likedItems, setLikedItems] = useState(() => {
    const saved = localStorage.getItem('ambica_liked');
    return saved ? JSON.parse(saved) : [];
  });

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    return localStorage.getItem('ambica_admin_auth') === 'true';
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('ambica_theme') || 'dark';
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('ambica_cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('ambica_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('ambica_saved', JSON.stringify(savedItems));
  }, [savedItems]);

  useEffect(() => {
    localStorage.setItem('ambica_liked', JSON.stringify(likedItems));
  }, [likedItems]);

  useEffect(() => {
    localStorage.setItem('ambica_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('ambica_theme', theme);
    if (theme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const loginAdmin = (pin) => {
    if (pin === '1432') {
      setIsAdminLoggedIn(true);
      localStorage.setItem('ambica_admin_auth', 'true');
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem('ambica_admin_auth');
  };

  const addProduct = (product) => {
    setProducts([{ ...product, id: Date.now().toString() }, ...products]);
  };

  const updateProduct = (updatedProduct) => {
    setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
    setSavedItems(prev => prev.filter(i => i !== id));
    setLikedItems(prev => prev.filter(i => i !== id));
    setCart(prev => prev.filter(item => item.product.id !== id));
  };

  const toggleSave = (id) => {
    setSavedItems(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleLike = (id) => {
    setLikedItems(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const updateCartQuantity = (productId, delta) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        const newQuantity = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const clearCart = () => setCart([]);

  return (
    <AppContext.Provider value={{
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      savedItems,
      toggleSave,
      likedItems,
      toggleLike,
      cart,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      theme,
      toggleTheme,
      isAdminLoggedIn,
      loginAdmin,
      logoutAdmin
    }}>
      {children}
    </AppContext.Provider>
  );
};
