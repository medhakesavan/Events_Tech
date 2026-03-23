import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Users, ArrowUpRight } from 'lucide-react';
import { format } from 'date-fns';

const EventCard = ({ event }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/event/${event.slug}`);
  };

  return (
    <div className="glass-card" style={{ 
        width: '100%', 
        overflow: 'hidden', 
        position: 'relative', 
        cursor: 'pointer',
        padding: '16px'
    }} onClick={handleCardClick}>
      
      <div style={{ 
          width: '100%', 
          height: '200px', 
          borderRadius: '16px', 
          background: `url(${event.coverImage || 'https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?auto=format&fit=crop&q=80&w=600'}) center/cover`,
          marginBottom: '16px',
          position: 'relative'
      }}>
        {event.isPaid && (
          <div style={{ 
              position: 'absolute', 
              top: '12px', 
              right: '12px', 
              background: 'rgba(0,0,0,0.6)', 
              backdropFilter: 'blur(10px)',
              padding: '6px 12px',
              borderRadius: '30px',
              fontSize: '12px',
              fontWeight: '700',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.2)'
          }}>
            ${event.ticketPrice}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
        <h3 className="font-premium" style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--text-primary)' }}>{event.title}</h3>
        <ArrowUpRight size={20} color="var(--text-secondary)" />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          <Calendar size={16} />
          {format(new Date(event.date), 'MMMM d, yyyy')} • {event.time}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          <MapPin size={16} />
          {event.isOnline ? 'Online' : event.location}
        </div>
      </div>

      <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          borderTop: '1px solid var(--border-color)', 
          paddingTop: '16px',
          marginTop: 'auto'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ 
              width: '28px', 
              height: '28px', 
              borderRadius: '50%', 
              background: `url(${event.hostImage || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + event.hostName}) center/cover` 
          }} />
          <span style={{ fontSize: '0.85rem', fontWeight: '500', color: 'var(--text-secondary)' }}>
            Hosted by <span style={{ color: 'var(--text-primary)' }}>{event.hostName}</span>
          </span>
        </div>
        
        {event.maxSeats > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            <Users size={14} />
            <span style={{ color: event.seatsLeft < 5 ? 'var(--accent-secondary)' : 'var(--text-secondary)', fontWeight: '600' }}>
              {event.seatsLeft} left
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventCard;
