import { useState } from 'react';
import axios from 'axios';
import { Vote, User, Lock, Mail } from 'lucide-react';

const API_URL = 'http://localhost:8080/api/auth';

export default function Auth({ setUser }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const endpoint = isLogin ? '/login' : '/register';
      const response = await axios.post(`${API_URL}${endpoint}`, formData);
      setUser(response.data);
    } catch (error) {
      alert('Authentication failed: ' + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem'}}>
          <Vote size={48} color="#1d4ed8" style={{marginBottom: '1rem'}} />
          <h2 style={{fontSize: '1.5rem', fontWeight: 700, color: '#1e293b'}}>ONLINE ELECTION SYSTEM</h2>
          <p style={{color: '#64748b', fontSize: '0.9rem'}}>Secure. Transparent. Reliable.</p>
        </div>

        <p style={{marginBottom: '1.5rem', fontWeight: 600}}>{isLogin ? 'Login to your account' : 'Create an account'}</p>
        
        <form onSubmit={handleSubmit} style={{gap: '1rem'}}>
          {!isLogin && (
            <div style={{position: 'relative'}}>
              <User size={18} color="#94a3b8" style={{position: 'absolute', top: '12px', left: '12px'}} />
              <input type="text" className="form-control" placeholder="Full Name" required
                style={{paddingLeft: '2.5rem'}}
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
          )}
          <div style={{position: 'relative'}}>
            <Mail size={18} color="#94a3b8" style={{position: 'absolute', top: '12px', left: '12px'}} />
            <input type="email" className="form-control" placeholder="Email Address" required
              style={{paddingLeft: '2.5rem'}}
              value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
          </div>
          <div style={{position: 'relative'}}>
            <Lock size={18} color="#94a3b8" style={{position: 'absolute', top: '12px', left: '12px'}} />
            <input type="password" className="form-control" placeholder="Password" required
              style={{paddingLeft: '2.5rem'}}
              value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
          </div>
          
          <button type="submit" className="btn btn-primary" style={{width: '100%', marginTop: '0.5rem', padding: '0.75rem'}}>
            {isLogin ? 'Login' : 'Register'}
          </button>
        </form>

        <p style={{marginTop: '2rem', fontSize: '0.9rem', color: '#64748b'}}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span style={{color: '#1d4ed8', cursor: 'pointer', fontWeight: 600}} onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'Register here' : 'Login here'}
          </span>
        </p>
      </div>
    </div>
  );
}
