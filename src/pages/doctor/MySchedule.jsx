import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Calendar,
    ChevronLeft,
    ChevronRight,
    Clock,
    User,
    MoreHorizontal,
    Filter,
    Table,
    Layout
} from 'lucide-react';

const MySchedule = () => {
    const [view, setView] = useState('Day'); // Day, Week
    const [selectedDate, setSelectedDate] = useState(new Date());

    const slots = [
        { time: '09:00 AM', patient: 'John Doe', type: 'General Checkup', status: 'Completed' },
        { time: '10:30 AM', patient: 'Jane Smith', type: 'Consultation', status: 'Booked' },
        { time: '11:45 AM', patient: 'Robert Brown', type: 'Follow Up', status: 'Booked' },
        { time: '01:00 PM', patient: '-', type: 'Lunch Break', status: 'Break' },
        { time: '02:30 PM', patient: 'Alice Williams', type: 'Clinical Exam', status: 'Cancelled' },
        { time: '04:00 PM', patient: 'Michael Davis', type: 'Report Review', status: 'Booked' },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Completed': return 'var(--brand-teal)';
            case 'Booked': return 'var(--brand-primary)';
            case 'Cancelled': return 'var(--critical)';
            default: return 'var(--text-muted)';
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem' }}>My Schedule</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Manage your daily appointments and time blocks.</p>
                </div>

                <div style={{ display: 'flex', gap: '1rem', background: 'var(--bg-surface)', padding: '6px', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
                    {['Day', 'Week'].map((v) => (
                        <button
                            key={v}
                            onClick={() => setView(v)}
                            style={{
                                padding: '8px 20px',
                                border: 'none',
                                borderRadius: '8px',
                                background: view === v ? 'var(--brand-primary)' : 'transparent',
                                color: view === v ? 'white' : 'var(--text-muted)',
                                fontWeight: '600',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            {v}
                        </button>
                    ))}
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '1.5rem' }}>
                {/* Main Schedule View */}
                <div className="glass" style={{ padding: '1.5rem', borderRadius: 'var(--radius-xl)', background: 'var(--bg-surface)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                            <button className="glass" style={{ padding: '8px', color: 'white' }}><ChevronLeft size={20} /></button>
                            <h2 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Thursday, February 26, 2026</h2>
                            <button className="glass" style={{ padding: '8px', color: 'white' }}><ChevronRight size={20} /></button>
                        </div>
                        <button className="glass" style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
                            <Filter size={18} /> Filter
                        </button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {slots.map((slot, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    padding: '1.25rem',
                                    borderRadius: '16px',
                                    background: slot.status === 'Break' ? 'rgba(255,255,255,0.01)' : 'rgba(255,255,255,0.03)',
                                    border: '1px solid var(--border-glass)',
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}
                            >
                                {slot.status !== 'Break' && (
                                    <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '4px', background: getStatusColor(slot.status) }} />
                                )}

                                <div style={{ minWidth: '100px', fontWeight: '700', color: 'var(--text-primary)' }}>
                                    {slot.time}
                                </div>

                                <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    {slot.status === 'Break' ? (
                                        <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>{slot.type}</span>
                                    ) : (
                                        <>
                                            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <User size={20} color="var(--text-muted)" />
                                            </div>
                                            <div>
                                                <h4 style={{ fontSize: '1rem', fontWeight: '700' }}>{slot.patient}</h4>
                                                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{slot.type}</p>
                                            </div>
                                        </>
                                    )}
                                </div>

                                <div style={{ padding: '6px 16px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '700', background: `rgba(255,255,255,0.05)`, color: getStatusColor(slot.status) }}>
                                    {slot.status}
                                </div>

                                <button style={{ marginLeft: '1.5rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                                    <MoreHorizontal size={20} />
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Calendar Side Picker */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="glass" style={{ padding: '1.5rem', borderRadius: 'var(--radius-xl)', background: 'var(--bg-surface)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ fontSize: '1rem', fontWeight: '700' }}>February 2026</h3>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <ChevronLeft size={16} />
                                <ChevronRight size={16} />
                            </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => <span key={d}>{d}</span>)}
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', textAlign: 'center' }}>
                            {Array.from({ length: 28 }).map((_, i) => (
                                <div
                                    key={i}
                                    style={{
                                        padding: '8px 0',
                                        borderRadius: '8px',
                                        background: i === 25 ? 'var(--brand-primary)' : 'transparent',
                                        color: i === 25 ? 'white' : 'inherit',
                                        fontSize: '0.85rem',
                                        cursor: 'pointer'
                                    }}
                                >
                                    {i + 1}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass" style={{ padding: '1.5rem', borderRadius: 'var(--radius-xl)', background: 'var(--bg-surface)' }}>
                        <h3 style={{ fontSize: '0.9rem', fontWeight: '600', marginBottom: '1rem', color: 'var(--text-muted)' }}>Stats Overview</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ fontSize: '0.85rem' }}>Full Sessions</span>
                                <span style={{ fontWeight: '700' }}>24</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ fontSize: '0.85rem' }}>Follow-ups</span>
                                <span style={{ fontWeight: '700' }}>12</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ fontSize: '0.85rem' }}>Cancellations</span>
                                <span style={{ fontWeight: '700', color: 'var(--critical)' }}>2</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MySchedule;
