import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, LogIn, Sparkles } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await login(email, password);
    if (result.success) {
      navigate('/dashboard');
    } else {
      alert(result.message);
    }
    setLoading(false);
  };

  return (
    <div style={{ 
        minHeight: '80vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'radial-gradient(circle at 10% 10%, rgba(131, 58, 180, 0.1) 0%, transparent 40%), radial-gradient(circle at 90% 90%, rgba(253, 29, 29, 0.1) 0%, transparent 40%)'
    }}>
      <div className="glass-card" style={{ padding: '60px', width: '100%', maxWidth: '500px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
        
        <div style={{ textAlign: 'center' }}>
          <div style={{ 
              background: 'var(--accent-gradient)', 
              width: '56px', 
              height: '56px', 
              borderRadius: '16px', 
              margin: '0 auto 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
          }}>
             <Sparkles size={28} color="white" />
          </div>
          <h1 className="font-premium" style={{ fontSize: '2.5rem', fontWeight: '800' }}>Welcome back</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>Log in to access your dashboard</p>
        </div>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Email address</label>
            <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px', 
                padding: '14px 20px', 
                borderRadius: '16px', 
                background: 'rgba(255,255,255,0.03)', 
                border: '1px solid var(--border-color)' 
            }}>
              <Mail size={20} color="var(--text-secondary)" />
              <input 
                type="email" 
                placeholder="you@example.com" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ background: 'transparent', border: 'none', color: 'white', width: '100%', outline: 'none' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Password</label>
            <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px', 
                padding: '14px 20px', 
                borderRadius: '16px', 
                background: 'rgba(255,255,255,0.03)', 
                border: '1px solid var(--border-color)' 
            }}>
              <Lock size={20} color="var(--text-secondary)" />
              <input 
                type="password" 
                placeholder="Minimum 8 characters" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ background: 'transparent', border: 'none', color: 'white', width: '100%', outline: 'none' }}
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading} 
            className="btn-premium" 
            style={{ padding: '16px', fontSize: '1.1rem', marginTop: '12px', justifyContent: 'center' }}
          >
            {loading ? 'Logging in...' : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <LogIn size={20} />
                <span>Log in</span>
              </div>
            )}
          </button>
        </form>

        <div style={{ textAlign: 'center' }}>
          <p style={{ color: 'var(--text-secondary)' }}>
            Don't have an account? <Link to="/signup" style={{ color: 'white', fontWeight: '600', textDecoration: 'underline' }}>Join Evently</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
