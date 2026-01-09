
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './admin/Login';
import AdminDashboard from './admin/AdminDashboard';

const AppRoutes: React.FC = () => {
  const { isLoggedIn } = useApp();

  return (
    <Routes>
      <Route path="/" element={<Layout><Home /></Layout>} />
      <Route 
        path="/admin" 
        element={isLoggedIn ? <AdminDashboard /> : <Login />} 
      />
      {/* Catch all redirect to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AppProvider>
  );
};

export default App;
