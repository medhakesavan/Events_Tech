import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URL, useAuth } from '../context/AuthContext';
import { Users, Mail, Check, X, ShieldCheck, FileDown, Search, ArrowLeft } from 'lucide-react';
import exportFromJSON from 'export-from-json';

const ManageAttendees = () => {
    const { eventId } = useParams();
    const navigate = useNavigate();
    const [attendees, setAttendees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchAttendees = async () => {
            try {
                const { data } = await axios.get(`${API_URL}/attendees/event/${eventId}`);
                if (data.success) {
                    setAttendees(data.data);
                }
            } catch (error) {
                console.error('Error fetching attendees:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchAttendees();
    }, [eventId]);

    const handleAction = async (ticketId, status) => {
        try {
            const { data } = await axios.put(`${API_URL}/tickets/manage/${ticketId}`, { status });
            if (data.success) {
                setAttendees(attendees.map(a => a._id === ticketId ? { ...a, status } : a));
            }
        } catch (error) {
            alert('Action failed');
        }
    };

    const handleExport = () => {
        const data = attendees.map(a => ({
            Name: a.user.name,
            Email: a.user.email,
            TicketID: a.ticketId,
            Status: a.status,
            Date: new Date(a.createdAt).toLocaleDateString()
        }));
        const fileName = `attendees_${eventId}`;
        const exportType =  exportFromJSON.types.csv;
        exportFromJSON({ data, fileName, exportType });
    };

    const filteredAttendees = attendees.filter(a => 
        a.user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        a.user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <div style={{ color: 'white', textAlign: 'center', padding: '100px' }}>Loading attendees...</div>;

    return (
        <div className="container" style={{ padding: '60px 20px 100px' }}>
            <button 
                onClick={() => navigate('/dashboard')} 
                style={{ background: 'transparent', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', marginBottom: '40px' }}
            >
                <ArrowLeft size={20} />
                <span>Back to dashboard</span>
            </button>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <h1 className="font-premium" style={{ fontSize: '2.5rem', fontWeight: '800' }}>Manage Attendees</h1>
                <div style={{ display: 'flex', gap: '16px' }}>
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
                            placeholder="Find attendee..." 
                            style={{ background: 'transparent', border: 'none', color: 'white', width: '100%', outline: 'none' }}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button onClick={handleExport} className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <FileDown size={18} />
                        Export List
                    </button>
                </div>
            </div>

            <div className="glass-panel" style={{ overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid var(--border-color)' }}>
                            <th style={{ padding: '20px' }}>Attendee</th>
                            <th style={{ padding: '20px' }}>Ticket ID</th>
                            <th style={{ padding: '20px' }}>Status</th>
                            <th style={{ padding: '20px' }}>Type</th>
                            <th style={{ padding: '20px' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredAttendees.length > 0 ? filteredAttendees.map((attendee, idx) => (
                            <tr key={idx} style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                                <td style={{ padding: '20px', color: 'white' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: `url(${attendee.user.profileImage || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + attendee.user.name}) center/cover` }} />
                                        <div>
                                            <div style={{ fontWeight: '600' }}>{attendee.user.name}</div>
                                            <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>{attendee.user.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td style={{ padding: '20px' }}>{attendee.ticketId}</td>
                                <td style={{ padding: '20px' }}>
                                    <span style={{ 
                                        padding: '4px 10px', 
                                        borderRadius: '30px', 
                                        background: attendee.status === 'confirmed' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                        color: attendee.status === 'confirmed' ? '#22c55e' : '#ef4444',
                                        fontSize: '0.8rem',
                                        fontWeight: '700'
                                    }}>
                                        {attendee.status.toUpperCase()}
                                    </span>
                                </td>
                                <td style={{ padding: '20px' }}>{attendee.ticketType.toUpperCase()}</td>
                                <td style={{ padding: '20px' }}>
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        {attendee.status !== 'confirmed' && (
                                            <button onClick={() => handleAction(attendee._id, 'confirmed')} style={{ padding: '8px', borderRadius: '8px', background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e' }}>
                                                <Check size={18} />
                                            </button>
                                        )}
                                        {attendee.status !== 'cancelled' && (
                                            <button onClick={() => handleAction(attendee._id, 'cancelled')} style={{ padding: '8px', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}>
                                                <X size={18} />
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="5" style={{ padding: '60px', textAlign: 'center' }}>No attendees found for this criteria.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageAttendees;
