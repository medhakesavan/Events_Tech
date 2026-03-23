import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { API_URL } from '../context/AuthContext';
import { User, Mail, FileText, Camera, Save, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const { user, setUser } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        bio: user?.bio || '',
        profileImage: user?.profileImage || ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await axios.put(`${API_URL}/users/profile`, formData);
            if (data.success) {
                setUser(data.data);
                localStorage.setItem('evently_user', JSON.stringify(data.data));
                alert('Profile updated successfully!');
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    if (!user) return <div style={{ color: 'white', textAlign: 'center', padding: '100px' }}>Please log in to view profile.</div>;

    return (
        <div className="container" style={{ padding: '60px 20px 100px', maxWidth: '800px' }}>
            <button 
                onClick={() => navigate(-1)} 
                style={{ background: 'transparent', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', marginBottom: '40px' }}
            >
                <ArrowLeft size={20} />
                <span>Back</span>
            </button>

            <div className="glass-card" style={{ padding: '60px' }}>
                <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                    <div style={{ position: 'relative', width: '120px', height: '120px', margin: '0 auto 24px' }}>
                        <div style={{ 
                            width: '100%', 
                            height: '100%', 
                            borderRadius: '50%', 
                            border: '4px solid var(--accent-primary)',
                            background: `url(${formData.profileImage || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + user.name}) center/cover`
                        }} />
                        <div style={{ 
                            position: 'absolute', 
                            bottom: '0', 
                            right: '0', 
                            background: 'var(--accent-primary)', 
                            width: '32px', 
                            height: '32px', 
                            borderRadius: '50%', 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center',
                            border: '2px solid black'
                        }}>
                            <Camera size={16} color="white" />
                        </div>
                    </div>
                    <h1 className="font-premium" style={{ fontSize: '2.5rem', fontWeight: '800' }}>Your Profile</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Update your public identity for the Evently community.</p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <label style={{ fontWeight: '600', color: 'var(--text-secondary)' }}>Full Name</label>
                            <div className="glass-panel" style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <User size={18} color="var(--text-secondary)" />
                                <input 
                                    name="name"
                                    type="text" 
                                    value={formData.name}
                                    onChange={handleChange}
                                    style={{ background: 'transparent', border: 'none', color: 'white', width: '100%', outline: 'none' }}
                                />
                            </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <label style={{ fontWeight: '600', color: 'var(--text-secondary)' }}>Email</label>
                            <div className="glass-panel" style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', gap: '12px', opacity: 0.6 }}>
                                <Mail size={18} color="var(--text-secondary)" />
                                <input 
                                    type="email" 
                                    value={user.email}
                                    disabled
                                    style={{ background: 'transparent', border: 'none', color: 'white', width: '100%', outline: 'none' }}
                                />
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontWeight: '600', color: 'var(--text-secondary)' }}>Profile Image URL</label>
                        <div className="glass-panel" style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <Camera size={18} color="var(--text-secondary)" />
                            <input 
                                name="profileImage"
                                type="text" 
                                placeholder="https://example.com/photo.jpg"
                                value={formData.profileImage}
                                onChange={handleChange}
                                style={{ background: 'transparent', border: 'none', color: 'white', width: '100%', outline: 'none' }}
                            />
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontWeight: '600', color: 'var(--text-secondary)' }}>Bio</label>
                        <div className="glass-panel" style={{ padding: '14px 20px', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                            <FileText size={18} color="var(--text-secondary)" style={{ marginTop: '4px' }} />
                            <textarea 
                                name="bio"
                                rows="4"
                                placeholder="Tell the community about yourself..."
                                value={formData.bio}
                                onChange={handleChange}
                                style={{ background: 'transparent', border: 'none', color: 'white', width: '100%', outline: 'none', resize: 'none' }}
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn-premium" style={{ width: '100%', padding: '18px', justifyContent: 'center' }} disabled={loading}>
                        <Save size={20} />
                        {loading ? 'Saving Changes...' : 'Save Profile'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Profile;
