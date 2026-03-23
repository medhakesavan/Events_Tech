import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URL, useAuth } from '../context/AuthContext';
import { Calendar, MapPin, Type, AlignLeft, DollarSign, Users, Image as ImageIcon, CheckCircle } from 'lucide-react';

const CreateEvent = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    isOnline: false,
    isPaid: false,
    ticketPrice: 0,
    maxSeats: 0,
    coverImage: ''
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    setLoading(true);

    try {
      const { data } = await axios.post(`${API_URL}/events`, formData);
      if (data.success) {
        alert('Event created successfully!');
        navigate(`/event/${data.data.slug}`);
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to create event');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: '60px 20px 100px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="font-premium" style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '8px' }}>Host an event</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '48px', fontSize: '1.1rem' }}>Share your passion and build your community with Evently.</p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          
          {/* General Details */}
          <div className="glass-panel" style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <h3 className="font-premium" style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle color="var(--accent-primary)" size={20} />
                General Details
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontWeight: '600' }}>Event Title</label>
                <input 
                    name="title"
                    type="text" 
                    placeholder="e.g., Midnight Jazz Session" 
                    required 
                    className="glass-panel" 
                    style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', color: 'white', border: '1px solid var(--border-color)', borderRadius: '12px' }}
                    value={formData.title}
                    onChange={handleChange}
                />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontWeight: '600' }}>Description</label>
                <textarea 
                    name="description"
                    rows="5" 
                    placeholder="What should people expect?" 
                    required 
                    className="glass-panel" 
                    style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', color: 'white', border: '1px solid var(--border-color)', borderRadius: '12px', resize: 'vertical' }}
                    value={formData.description}
                    onChange={handleChange}
                />
            </div>
          </div>

          {/* Logistics */}
          <div className="glass-panel" style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <h3 className="font-premium" style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Calendar color="var(--accent-primary)" size={20} />
                Logistics
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontWeight: '600' }}>Date</label>
                    <input 
                        name="date"
                        type="date" 
                        required 
                        style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', color: 'white', border: '1px solid var(--border-color)', borderRadius: '12px' }}
                        value={formData.date}
                        onChange={handleChange}
                    />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontWeight: '600' }}>Time</label>
                    <input 
                        name="time"
                        type="time" 
                        required 
                        style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', color: 'white', border: '1px solid var(--border-color)', borderRadius: '12px' }}
                        value={formData.time}
                        onChange={handleChange}
                    />
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontWeight: '600' }}>Location / Link</label>
                <input 
                    name="location"
                    type="text" 
                    placeholder="Address or Meeting Link" 
                    required 
                    style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', color: 'white', border: '1px solid var(--border-color)', borderRadius: '12px' }}
                    value={formData.location}
                    onChange={handleChange}
                />
            </div>
            
            <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                <input name="isOnline" type="checkbox" checked={formData.isOnline} onChange={handleChange} />
                <span>This is an online event</span>
            </label>
          </div>

          {/* Ticketing */}
          <div className="glass-panel" style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <h3 className="font-premium" style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <DollarSign color="var(--accent-primary)" size={20} />
                Ticketing
            </h3>

            <div style={{ display: 'flex', gap: '40px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                    <input name="isPaid" type="checkbox" checked={formData.isPaid} onChange={handleChange} />
                    <span>Paid Ticket</span>
                </label>
                {formData.isPaid && (
                   <input 
                    name="ticketPrice"
                    type="number" 
                    placeholder="Price in USD" 
                    style={{ padding: '8px 16px', background: 'rgba(255,255,255,0.02)', color: 'white', border: '1px solid var(--border-color)', borderRadius: '8px', width: '120px' }}
                    value={formData.ticketPrice}
                    onChange={handleChange}
                   />
                )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontWeight: '600' }}>Available Seats (0 for unlimited)</label>
                <input 
                    name="maxSeats"
                    type="number" 
                    placeholder="e.g., 50" 
                    style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', color: 'white', border: '1px solid var(--border-color)', borderRadius: '12px' }}
                    value={formData.maxSeats}
                    onChange={handleChange}
                />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading} 
            className="btn-premium" 
            style={{ padding: '20px', fontSize: '1.25rem', justifyContent: 'center' }}
          >
            {loading ? 'Creating Experience...' : 'Launch Event'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateEvent;
