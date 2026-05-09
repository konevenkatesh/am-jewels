import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, AppContext } from './context/AppContext';
import CustomerApp from './pages/CustomerApp';
import AdminApp from './pages/AdminApp';
import AdminLogin from './pages/AdminLogin';
import ProductDetails from './pages/ProductDetails';

const AdminRoute = () => {
  const { isAdminLoggedIn } = useContext(AppContext);
  return isAdminLoggedIn ? <AdminApp /> : <AdminLogin />;
};

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="app-container">
          <Routes>
            <Route path="/" element={<CustomerApp />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/admin/*" element={<AdminRoute />} />
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
