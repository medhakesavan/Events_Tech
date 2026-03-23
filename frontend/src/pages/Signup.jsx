import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, UserPlus, Sparkles } from 'lucide-react';

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await signup(formData);
    if (result.success) {
      navigate('/dashboard');
    } else {
      alert(result.message);
    }
    setLoading(false);
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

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
          <h1 className="font-premium" style={{ fontSize: '2.5rem', fontWeight: '800' }}>Get started</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>Create an account to host and discover</p>
        </div>

        <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Full name</label>
            <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px', 
                padding: '14px 20px', 
                borderRadius: '16px', 
                background: 'rgba(255,255,255,0.03)', 
                border: '1px solid var(--border-color)' 
            }}>
              <User size={20} color="var(--text-secondary)" />
              <input 
                name="name"
                type="text" 
                placeholder="First Last" 
                required 
                value={formData.name}
                onChange={handleChange}
                style={{ background: 'transparent', border: 'none', color: 'white', width: '100%', outline: 'none' }}
              />
            </div>
          </div>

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
                name="email"
                type="email" 
                placeholder="you@example.com" 
                required 
                value={formData.email}
                onChange={handleChange}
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
                name="password"
                type="password" 
                placeholder="Minimum 8 characters" 
                required 
                value={formData.password}
                onChange={handleChange}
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
            {loading ? 'Creating account...' : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <UserPlus size={20} />
                <span>Create Account</span>
              </div>
            )}
          </button>
        </form>

        <div style={{ textAlign: 'center' }}>
          <p style={{ color: 'var(--text-secondary)' }}>
            Already have an account? <Link to="/login" style={{ color: 'white', fontWeight: '600', textDecoration: 'underline' }}>Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
