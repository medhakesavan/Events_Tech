import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { API_URL, useAuth } from '../context/AuthContext';
import { LayoutDashboard, Users, Ticket, DollarSign, Calendar, Eye, Settings, FileDown, Plus } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [myEvents, setMyEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
        navigate('/login');
        return;
    }
    const fetchData = async () => {
      try {
        const statsRes = await axios.get(`${API_URL}/attendees/stats`);
        const eventsRes = await axios.get(`${API_URL}/events/my-events`);
        if (statsRes.data.success) setStats(statsRes.data.data);
        if (eventsRes.data.success) setMyEvents(eventsRes.data.data);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user, navigate]);

  if (loading) return <div style={{ color: 'white', textAlign: 'center', padding: '100px' }}>Loading your dashboard...</div>;

  return (
    <div className="container" style={{ padding: '60px 20px 100px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px' }}>
        <div>
          <h1 className="font-premium" style={{ fontSize: '3rem', fontWeight: '800' }}>Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Welcome back, {user.name}. Manage your hosting empire.</p>
        </div>
        <Link to="/create-event" className="btn-premium">
          <Plus size={20} />
          Create New Event
        </Link>
      </div>

      {/* Stats Section */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginBottom: '60px' }}>
         {[ 
            { label: 'Total Events', value: stats?.totalEvents || 0, icon: Calendar, color: '#833ab4' },
            { label: 'Attending', value: stats?.confirmedAttendees || 0, icon: Users, color: '#fd1d1d' },
            { label: 'Tickets Sold', value: stats?.totalTicketsSold || 0, icon: Ticket, color: '#fcb045' },
            { label: 'Revenue', value: `$${stats?.totalRevenue || 0}`, icon: DollarSign, color: '#00d2ff' }
         ].map((stat, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '24px', display: 'flex', gap: '20px', alignItems: 'center' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: `${stat.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <stat.icon size={24} color={stat.color} />
                </div>
                <div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '4px' }}>{stat.label}</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: '800' }}>{stat.value}</div>
                </div>
            </div>
         ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '40px' }}>
          
          {/* My Events List */}
          <div>
            <h2 className="font-premium" style={{ fontSize: '1.75rem', marginBottom: '24px' }}>My Hosted Events</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {myEvents.length > 0 ? myEvents.map(event => (
                    <div key={event._id} className="glass-panel" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                            <div style={{ width: '100px', height: '100px', borderRadius: '12px', background: `url(${event.coverImage || 'https://images.unsplash.com/photo-1540575861501-7cf05a4b125a'}) center/cover` }} />
                            <div>
                                <h4 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>{event.title}</h4>
                                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', gap: '16px' }}>
                                    <span>{new Date(event.date).toLocaleDateString()}</span>
                                    <span>{event.attendees.length} Attendees</span>
                                </div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button onClick={() => navigate(`/event/${event.slug}`)} className="btn-secondary" style={{ padding: '10px' }} title="View Public Page">
                                <Eye size={18} />
                            </button>
                            <button onClick={() => navigate(`/manage-attendees/${event._id}`)} className="btn-secondary" style={{ padding: '10px' }} title="Manage Attendees">
                                <Users size={18} />
                            </button>
                            <button className="btn-secondary" style={{ padding: '10px' }} title="Event Settings">
                                <Settings size={18} />
                            </button>
                        </div>
                    </div>
                )) : (
                    <div style={{ padding: '60px', textAlign: 'center', background: 'var(--glass-bg)', borderRadius: '24px', border: '1px dashed var(--border-color)' }}>
                        You haven't hosted any events yet.
                    </div>
                )}
            </div>
          </div>

          {/* Quick Actions / Activity */}
          <div>
            <h2 className="font-premium" style={{ fontSize: '1.75rem', marginBottom: '24px' }}>Quick Actions</h2>
            <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <button className="btn-secondary" style={{ width: '100%', justifyContent: 'flex-start' }} onClick={() => navigate('/check-in')}>
                    Scan QR for Check-in
                </button>
                <button className="btn-secondary" style={{ width: '100%', justifyContent: 'flex-start' }}>
                    Bulk Email Attendees
                </button>
                <div style={{ borderTop: '1px solid var(--border-color)', margin: '16px 0', paddingTop: '16px' }}>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>Hosting Tip: Add a cover photo with high contrast to increase RSVPs by 30%.</p>
                </div>
            </div>
          </div>
      </div>
    </div>
  );
};

export default Dashboard;
