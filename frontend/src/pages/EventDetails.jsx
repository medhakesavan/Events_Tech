import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URL, useAuth } from '../context/AuthContext';
import { Calendar, MapPin, Share2, Users, Heart, ArrowLeft, Clock, ShieldCheck } from 'lucide-react';
import { format } from 'date-fns';

const EventDetails = () => {
  const { slug } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [booking, setBooking] = useState(false);
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/events/slug/${slug}`);
        if (data.success) {
          setEvent(data.data);
        }
      } catch (error) {
        console.error('Error fetching event details:', error);
      }
    };
    fetchEvent();
  }, [slug]);

  const handleBooking = async () => {
    if (!user) {
        navigate('/login');
        return;
    }
    setBooking(true);
    try {
        const { data } = await axios.post(`${API_URL}/tickets/book`, { event_id: event._id });
        if (data.success) {
            setBooked(true);
            alert('RSVP Successful! You will receive a confirmation shortly.');
        }
    } catch (error) {
        alert(error.response?.data?.message || 'Something went wrong');
    } finally {
        setBooking(false);
    }
  };

  if (!event) return <div style={{ color: 'white', textAlign: 'center', padding: '100px' }}>Loading event details...</div>;

  return (
    <div className="container" style={{ padding: '60px 20px 100px' }}>
      <button 
        onClick={() => navigate(-1)} 
        style={{ background: 'transparent', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', marginBottom: '40px' }}
      >
        <ArrowLeft size={20} />
        <span>Back to explore</span>
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '50px' }}>
        
        {/* Left Content */}
        <div>
          <div style={{ 
              width: '100%', 
              height: '500px', 
              borderRadius: '24px', 
              background: `url(${event.coverImage || 'https://images.unsplash.com/photo-1540575861501-7cf05a4b125a'}) center/cover`,
              marginBottom: '40px',
              border: '1px solid var(--border-color)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
          }} />

          <h1 className="font-premium" style={{ fontSize: '3.5rem', fontWeight: '800', lineHeight: '1.2', marginBottom: '16px' }}>{event.title}</h1>
          
          <div style={{ display: 'flex', gap: '20px', marginBottom: '40px' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: `url(${event.hostImage || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + event.hostName}) center/cover` }} />
                <span>Hosted by <b style={{ color: 'white' }}>{event.hostName}</b></span>
             </div>
             <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
                <Users size={18} />
                <span>{event.attendees.length} people attending</span>
             </div>
          </div>

          <div className="glass-panel" style={{ padding: '40px', marginBottom: '40px' }}>
            <h3 className="font-premium" style={{ fontSize: '1.5rem', marginBottom: '20px' }}>About this event</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', whiteSpace: 'pre-wrap', lineHeight: '1.8' }}>
              {event.description}
            </p>
          </div>

          {/* Speaker Placeholder if needed */}
          <div className="glass-panel" style={{ padding: '40px' }}>
            <h3 className="font-premium" style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Event Host</h3>
            <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
                <div style={{ width: '100px', height: '100px', borderRadius: '16px', background: `url(${event.hostImage || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + event.hostName}) center/cover` }} />
                <div>
                   <h4 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>{event.hostName}</h4>
                   <p style={{ color: 'var(--text-secondary)' }}>{event.hostBio || 'No bio available for this host.'}</p>
                </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar - RSVP */}
        <div style={{ position: 'sticky', top: '100px', height: 'fit-content' }}>
          <div className="glass-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', gap: '12px' }}>
                   <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(253, 29, 29, 0.1)', display: 'flex', alignItems: 'center', justify: 'center' }}>
                      <Calendar color="var(--accent-secondary)" size={24} />
                   </div>
                   <div>
                      <div style={{ fontWeight: '700', fontSize: '1.1rem' }}>{format(new Date(event.date), 'EEEE, MMMM d')}</div>
                      <div style={{ color: 'var(--text-secondary)' }}>{event.time} onwards</div>
                   </div>
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                   <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(131, 58, 180, 0.1)', display: 'flex', alignItems: 'center', justify: 'center' }}>
                      <MapPin color="var(--accent-primary)" size={24} />
                   </div>
                   <div>
                      <div style={{ fontWeight: '700', fontSize: '1.1rem' }}>{event.isOnline ? 'Online Event' : event.location}</div>
                      <div style={{ color: 'var(--text-secondary)' }}>Location details</div>
                   </div>
                </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '24px' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <span style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>Ticket Price</span>
                  <span style={{ fontSize: '1.5rem', fontWeight: '800' }}>{event.isPaid ? `$${event.ticketPrice}` : 'FREE'}</span>
               </div>

               {event.maxSeats > 0 && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '0.9rem' }}>
                    <Users size={16} />
                    <span>Oops, only <b style={{ color: 'var(--accent-secondary)' }}>{event.seatsLeft} seats left</b> for this!</span>
                  </div>
               )}

               <button 
                onClick={handleBooking} 
                disabled={booking || booked} 
                className="btn-premium" 
                style={{ width: '100%', padding: '18px', textAlign: 'center', display: 'block', fontSize: '1.1rem' }}
               >
                 {booked ? (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                        <ShieldCheck size={20} />
                        You're in!
                    </div>
                 ) : booking ? 'RSVPing...' : 'Get Tickets Now'}
               </button>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
                <button className="btn-secondary" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    <Share2 size={18} />
                    Share
                </button>
                <button className="btn-secondary" style={{ width: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Heart size={20} />
                </button>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '24px', color: 'var(--text-secondary)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
             <Clock size={16} />
             <span>Hurry up! Booking closes in 2 days.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
