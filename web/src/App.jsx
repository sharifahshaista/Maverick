import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import ScrollToTop from './components/ScrollToTop.jsx';
import { AuthProvider } from './contexts/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import HomePage from './pages/HomePage.jsx';
import SportsCatalogPage from './pages/SportsCatalogPage.jsx';
import SportDetailPage from './pages/SportDetailPage.jsx';
import FacilitiesPage from './pages/FacilitiesPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import FavoritesPage from './pages/FavoritesPage.jsx';
import MyJourneyPage from './pages/MyJourneyPage.jsx';
import RecommendationsPage from './pages/RecommendationsPage.jsx';
import AuthPage from './pages/AuthPage.jsx';

function App() {
  return (
    <Router>
      <AuthProvider>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/sports" element={<SportsCatalogPage />} />
          <Route path="/sports/:id" element={<SportDetailPage />} />
          <Route path="/facilities" element={<FacilitiesPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/favorites" 
            element={
              <ProtectedRoute>
                <FavoritesPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/my-journey" 
            element={
              <ProtectedRoute>
                <MyJourneyPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/recommendations" 
            element={
              <ProtectedRoute>
                <RecommendationsPage />
              </ProtectedRoute>
            } 
          />
        </Routes>
        <Toaster />
      </AuthProvider>
    </Router>
  );
}

export default App;
