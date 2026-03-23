import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Calendar, User, LogOut, PlusSquare, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="glass-panel" style={{ 
        position: 'sticky', 
        top: '20px', 
        zIndex: 100, 
        margin: '20px auto', 
        width: '90%', 
        maxWidth: '1200px',
        padding: '12px 30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ 
            background: 'var(--accent-gradient)', 
            width: '40px', 
            height: '40px', 
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            <Calendar size={24} color="white" />
        </div>
        <span className="font-premium" style={{ fontSize: '24px', fontWeight: '700', letterSpacing: '-1px' }}>Evently</span>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <Link to="/explore" style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>Explore</Link>
        
        {user ? (
          <>
            <Link to="/dashboard" className="btn-secondary" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <LayoutDashboard size={18} />
              Host Dashboard
            </Link>
            <Link to="/create-event" className="btn-premium" style={{ padding: '8px 20px' }}>
              <PlusSquare size={18} />
              Create
            </Link>
            <div style={{ position: 'relative', cursor: 'pointer', marginLeft: '10px' }} onClick={() => navigate('/profile')}>
                <div style={{ 
                    width: '40px', 
                    height: '40px', 
                    borderRadius: '50%', 
                    border: '2px solid var(--border-color)',
                    background: `url(${user.profileImage || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + user.name}) center/cover`
                }} title="Profile" />
            </div>
            <button onClick={handleLogout} style={{ background: 'transparent', color: 'var(--text-secondary)' }}>
                <LogOut size={20} />
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>Login</Link>
            <Link to="/signup" className="btn-premium">Get Started</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
