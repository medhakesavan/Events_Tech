import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URL, useAuth } from '../context/AuthContext';
import { QrCode, ArrowLeft, ShieldCheck, AlertCircle } from 'lucide-react';

const CheckIn = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [ticketId, setTicketId] = useState('');
    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleCheckIn = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus(null);
        try {
            // Usually this would come from a QR scanner library, but here we take manual input for ID
            // or simulation of scanner result
            const { data } = await axios.post(`${API_URL}/attendees/check-in`, { 
                ticketId,
                eventId: localStorage.getItem('active_event_id') // Helper if host is managing specific event
            });
            if (data.success) {
                setStatus({ type: 'success', message: 'Check-in successful! Welcome.' });
            }
        } catch (error) {
            setStatus({ type: 'error', message: error.response?.data?.message || 'Check-in failed' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ padding: '100px 20px', maxWidth: '600px' }}>
             <button 
                onClick={() => navigate('/dashboard')} 
                style={{ background: 'transparent', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', marginBottom: '40px' }}
            >
                <ArrowLeft size={20} />
                <span>Back to dashboard</span>
            </button>

            <div className="glass-card" style={{ padding: '60px', textAlign: 'center' }}>
                <div style={{ 
                    background: 'rgba(0, 210, 255, 0.1)', 
                    width: '64px', 
                    height: '64px', 
                    borderRadius: '20px', 
                    margin: '0 auto 24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <QrCode size={32} color="#00d2ff" />
                </div>
                <h1 className="font-premium" style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '16px' }}>Attendee Check-in</h1>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '40px' }}>Scan the attendee's ticket QR code or enter the Ticket ID manually.</p>

                <form onSubmit={handleCheckIn} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div className="glass-panel" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <QrCode size={20} color="var(--text-secondary)" />
                        <input 
                            type="text" 
                            placeholder="EVTLY-XXXX-XXXX" 
                            style={{ background: 'transparent', border: 'none', color: 'white', width: '100%', outline: 'none', fontSize: '1.2rem', fontWeight: '600' }}
                            value={ticketId}
                            onChange={(e) => setTicketId(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="btn-premium" style={{ width: '100%', padding: '20px', justifyContent: 'center' }} disabled={loading}>
                        {loading ? 'Verifying...' : 'Validate Entry'}
                    </button>
                </form>

                {status && (
                    <div style={{ 
                        marginTop: '40px', 
                        padding: '24px', 
                        borderRadius: '16px', 
                        background: status.type === 'success' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                        border: `1px solid ${status.type === 'success' ? '#22c55e' : '#ef4444'}`,
                        color: status.type === 'success' ? '#22c55e' : '#ef4444',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        justifyContent: 'center'
                    }}>
                        {status.type === 'success' ? <ShieldCheck size={24} /> : <AlertCircle size={24} />}
                        <span style={{ fontWeight: '600' }}>{status.message}</span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CheckIn;
