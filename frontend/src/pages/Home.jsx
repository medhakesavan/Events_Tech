import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../context/AuthContext';
import EventCard from '../components/EventCard';
import { Calendar, Search, Sparkles } from 'lucide-react';

const Home = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/events`);
        if (data.success) {
          setEvents(data.data);
        }
      } catch (error) {
        console.error('Error fetching events:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  return (
    <div className="container" style={{ paddingBottom: '100px' }}>
      <div className="aurora-bg"></div>
      
      {/* Hero Section */}
      <section style={{ 
          textAlign: 'center', 
          padding: '120px 0 80px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px'
      }}>
        <div style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '8px', 
            padding: '8px 16px', 
            borderRadius: '100px', 
            background: 'rgba(131, 58, 180, 0.1)', 
            border: '1px solid rgba(131, 58, 180, 0.2)',
            color: 'var(--accent-primary)',
            fontSize: '0.9rem',
            fontWeight: '600'
        }}>
            <Sparkles size={16} />
            <span>Discover the next big event</span>
        </div>
        
        <h1 className="font-premium" style={{ 
            fontSize: '4.5rem', 
            fontWeight: '800', 
            letterSpacing: '-2px', 
            background: 'linear-gradient(to bottom, #fff 0%, #aaa 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            maxWidth: '900px',
            lineHeight: '1.1'
        }}>
          Unforgettable experiences, <br />
          <span className="text-gradient">all in one place.</span>
        </h1>
        
        <p style={{ 
            color: 'var(--text-secondary)', 
            fontSize: '1.25rem', 
            maxWidth: '600px',
            fontWeight: '400'
        }}>
          Evently is the modern platform for hosting and discovering local events, workshops, and meetups. Join 50,000+ creators today.
        </p>

        <div style={{ marginTop: '32px', display: 'flex', gap: '16px' }}>
          <button className="btn-premium" style={{ fontSize: '1.1rem', padding: '16px 40px' }} onClick={() => navigate('/create-event')}>Create Your Event</button>
          <button className="btn-secondary" style={{ fontSize: '1.1rem', padding: '16px 40px' }} onClick={() => navigate('/events')}>Explore Events</button>
        </div>
      </section>

      {/* Featured Section */}
      <section>
        <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: '40px' 
        }}>
          <h2 className="font-premium" style={{ fontSize: '2rem', fontWeight: '700' }}>Featured Events</h2>
          <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px', 
              padding: '10px 20px', 
              borderRadius: '120px', 
              background: 'var(--glass-bg)', 
              border: '1px solid var(--border-color)',
              width: '300px'
          }}>
            <Search size={18} color="var(--text-secondary)" />
            <input 
              type="text" 
              placeholder="Search events..." 
              style={{ background: 'transparent', border: 'none', color: 'white', width: '100%', outline: 'none' }}
            />
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-secondary)' }}>Loading experiences...</div>
        ) : (
          <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
              gap: '30px' 
          }}>
            {events.length > 0 ? events.map(event => (
              <EventCard key={event._id} event={event} />
            )) : (
              <div style={{ 
                  gridColumn: '1/-1', 
                  textAlign: 'center', 
                  padding: '60px', 
                  borderRadius: '24px', 
                  background: 'var(--glass-bg)',
                  border: '1px dashed var(--border-color)',
                  color: 'var(--text-secondary)'
              }}>
                No events found. Start by hosting one!
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
