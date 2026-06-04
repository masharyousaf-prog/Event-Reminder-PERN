import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchEvent, createEvent, deleteEvent, updateEvent } from '../store/eventSlice.js';
import { logout } from '../store/authSlice.js';
import CountdownTimer from './Countdown.jsx';
import { Trash2, Plus, LogOut, CalendarCheck, Edit } from 'lucide-react';

const Dashboard = () => {
    const dispatch = useDispatch();
    const events = useSelector(state => state.event.items);
    const [formData, setFormData] = useState({ title: '', description: '', reminderTime: '' });
    const [editingId, setEditingId] = useState(null);
    const [editData, setEditData] = useState({ title: '', description: '', reminderTime: '' });

    useEffect(() => { dispatch(fetchEvent()); }, [dispatch]);

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(createEvent(formData));
        setFormData({ title: '', description: '', reminderTime: '' });
    };

    return (
        <div className="container">
            {/* Header */}
            <nav className="top-nav">
                <h1>My Events</h1>
                <button className="btn btn-danger-outline" onClick={() => dispatch(logout())}>
                    <LogOut size={18} /> Sign Out
                </button>
            </nav>

            {/* Add Event Form Area */}
            <div className="glass-card" style={{ marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.25rem' }}>
                    <CalendarCheck color="var(--primary)" size={24} /> Create New Reminder
                </h3>
                
                <form onSubmit={handleSubmit} className="input-group">
                    <input 
                        type="text" className="input-field" placeholder="E.g., Final Exam, Dentist Appt..." 
                        value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required 
                    />
                    <input 
                        type="text" className="input-field" placeholder="Description..." 
                        value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required 
                    />
                    <input 
                        type="datetime-local" className="input-field" 
                        value={formData.reminderTime} onChange={e => setFormData({...formData, reminderTime: e.target.value})} required 
                    />
                    <button type="submit" className="btn btn-primary">
                        <Plus size={20}/> Add Event
                    </button>
                </form>
            </div>

            {/* Events Grid */}
            <div className="events-grid">
                {events.length === 0 ? (
                    <div className="glass-card" style={{ gridColumn: "1 / -1", textAlign: "center", color: "var(--text-muted)" }}>
                        <p>You have no upcoming events. Add one above!</p>
                    </div>
                ) : (
                    events.map(ev => (
                        <div key={ev.id} className="glass-card event-card">
                            <div className="event-header">
                                <h3 className="event-title">{ev.title}</h3>
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                    <button 
                                        type="button"
                                        onClick={() => dispatch(deleteEvent(ev.id))} 
                                        style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', transition: '0.2s' }}
                                        onMouseOver={(e) => e.currentTarget.style.color = 'var(--danger)'}
                                        onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                                    >
                                        <Trash2 size={20} />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => { setEditingId(ev.id); setEditData({ title: ev.title, description: ev.description || '', reminderTime: ev.reminderTime || '' }) }}
                                        style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', transition: '0.2s' }}
                                        onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary)'}
                                        onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                                    >
                                        <Edit size={20} />
                                    </button>
                                </div>
                            </div>
                            
                            {/* Inline edit form when editing this event */}
                            {editingId === ev.id ? (
                                <form className="edit-form" onSubmit={(e) => { e.preventDefault(); dispatch(updateEvent({ id: ev.id, eventData: editData })); setEditingId(null); }}>
                                    <input type="text" className="input-field" value={editData.title} onChange={e => setEditData({...editData, title: e.target.value})} required />
                                    <input type="text" className="input-field" value={editData.description} onChange={e => setEditData({...editData, description: e.target.value})} />
                                    <input type="datetime-local" className="input-field" value={editData.reminderTime} onChange={e => setEditData({...editData, reminderTime: e.target.value})} required />
                                    <div style={{ display: 'flex', gap: '8px', marginTop: '0.5rem' }}>
                                        <button type="submit" className="btn btn-primary">Save</button>
                                        <button type="button" className="btn btn-secondary" onClick={() => setEditingId(null)}>Cancel</button>
                                    </div>
                                </form>
                            ) : (
                                ev.description && <p className="event-desc">{ev.description}</p>
                            )}
                            
                            <div style={{ marginTop: 'auto', paddingTop: '1rem' }}>
                                <CountdownTimer reminderTime={ev.reminderTime} />
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Dashboard;