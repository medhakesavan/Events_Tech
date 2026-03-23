import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../context/AuthContext';
import EventCard from '../components/EventCard';
import { Search, Rocket, Plus, Sparkles, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Events = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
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

    const filteredEvents = events.filter(event => 
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.location.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="container" style={{ paddingBottom: '120px' }}>
            <div className="aurora-bg"></div>
            
            {/* HER0 SECTION (Same as Screenshot) */}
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

            {/* Search Bar Section */}
            <div style={{ 
                marginBottom: '60px',
                display: 'flex',
                justifyContent: 'center'
            }}>
                <div style={{ 
                    display: 'flex', 
                    gap: '20px', 
                    background: 'var(--glass-bg)', 
                    padding: '16px 24px', 
                    borderRadius: '100px', 
                    border: '1px solid var(--border-color)',
                    alignItems: 'center',
                    maxWidth: '800px',
                    width: '100%'
                }}>
                    <Search size={22} color="var(--text-secondary)" />
                    <input 
                        type="text" 
                        placeholder="Search for events, locations, or dates..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ 
                            flex: 1,
                            background: 'transparent', 
                            border: 'none', 
                            color: 'white', 
                            outline: 'none',
                            fontSize: '1.1rem'
                        }} 
                    />
                    <div style={{ width: '1px', height: '24px', background: 'var(--border-color)' }} />
                    <button style={{ background: 'transparent', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Filter size={18} />
                        Filter
                    </button>
                </div>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-secondary)' }}>Loading experiences...</div>
            ) : (
                <div style={{ position: 'relative' }}>
                    {filteredEvents.length > 0 ? (
                        <div style={{ 
                            display: 'grid', 
                            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
                            gap: '30px' 
                        }}>
                            {filteredEvents.map(event => (
                                <EventCard key={event._id} event={event} />
                            ))}
                        </div>
                    ) : (
                        <div style={{ 
                            textAlign: 'center', 
                            padding: '80px 40px', 
                            background: 'var(--glass-bg)', 
                            borderRadius: '32px', 
                            border: '1px dashed var(--border-color)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '24px'
                        }}>
                            <div style={{ 
                                width: '80px', 
                                height: '80px', 
                                borderRadius: '24px', 
                                background: 'rgba(131, 58, 180, 0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <Rocket size={40} color="var(--accent-primary)" />
                            </div>
                            <div>
                                <h3 className="font-premium" style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '8px' }}>No events available yet</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>Be the first to create an event and build your community on Evently.</p>
                            </div>
                            <button 
                                onClick={() => navigate('/create-event')} 
                                className="btn-premium" 
                                style={{ padding: '14px 32px' }}
                            >
                                <Plus size={20} />
                                Create Event
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Events;
