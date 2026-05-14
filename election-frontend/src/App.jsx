import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import Admin from './components/Admin';
import Results from './components/Results';
import Profile from './components/Profile';
import Settings from './components/Settings';
import Elections from './components/Elections';
import Candidates from './components/Candidates';
import MainLayout from './components/MainLayout';

function App() {
  const [user, setUser] = useState(null);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={!user ? <Auth setUser={setUser} /> : <Navigate to={user.role === 'ADMIN' ? '/admin' : '/dashboard'} />} />
        
        <Route path="/dashboard" element={
          user ? (
            <MainLayout user={user} setUser={setUser}>
              <Dashboard user={user} />
            </MainLayout>
          ) : <Navigate to="/auth" />
        } />
        
        <Route path="/admin" element={
          user && user.role === 'ADMIN' ? (
            <MainLayout user={user} setUser={setUser}>
              <Admin />
            </MainLayout>
          ) : <Navigate to="/auth" />
        } />

        <Route path="/elections" element={
          user ? (
            <MainLayout user={user} setUser={setUser}>
              <Elections user={user} />
            </MainLayout>
          ) : <Navigate to="/auth" />
        } />

        <Route path="/candidates" element={
          user ? (
            <MainLayout user={user} setUser={setUser}>
              <Candidates user={user} />
            </MainLayout>
          ) : <Navigate to="/auth" />
        } />

        <Route path="/results" element={
          user ? (
            <MainLayout user={user} setUser={setUser}>
              <Results />
            </MainLayout>
          ) : <Navigate to="/auth" />
        } />
        
        <Route path="/profile" element={
          user ? (
            <MainLayout user={user} setUser={setUser}>
              <Profile user={user} />
            </MainLayout>
          ) : <Navigate to="/auth" />
        } />
        
        <Route path="/settings" element={
          user ? (
            <MainLayout user={user} setUser={setUser}>
              <Settings />
            </MainLayout>
          ) : <Navigate to="/auth" />
        } />
        
        <Route path="*" element={<Navigate to="/auth" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
