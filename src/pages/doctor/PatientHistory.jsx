import React, { useState } from 'react';
import {
    Search,
    User,
    ChevronRight,
    Calendar,
    FileText,
    Activity,
    Clock,
    Plus,
    Filter,
    Download
} from 'lucide-react';
import { motion } from 'framer-motion';

const PatientHistory = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const patients = [
        { id: 1, name: 'John Doe', age: 34, gender: 'Male', lastVisit: '2026-02-20', condition: 'Hypertension' },
        { id: 2, name: 'Jane Smith', age: 28, gender: 'Female', lastVisit: '2026-02-15', condition: 'Type 2 Diabetes' },
        { id: 3, name: 'Robert Brown', age: 45, gender: 'Male', lastVisit: '2026-02-10', condition: 'Acute Bronchitis' },
        { id: 4, name: 'Alice Williams', age: 25, gender: 'Female', lastVisit: '2026-02-05', condition: 'Seasonal Allergies' },
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
                <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem' }}>Patient Database</h1>
                <p style={{ color: 'var(--text-muted)' }}>Access complete medical records and consultation history.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                {/* Patient List */}
                <div className="glass" style={{ padding: '1.5rem', borderRadius: 'var(--radius-xl)', background: 'var(--bg-surface)', height: 'calc(100vh - 250px)', overflowY: 'auto' }}>
                    <div style={{ display: 'flex', backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '12px', padding: '10px 16px', marginBottom: '1.5rem', border: '1px solid var(--border-glass)' }}>
                        <Search size={20} color="var(--text-muted)" style={{ marginRight: '12px' }} />
                        <input
                            type="text"
                            placeholder="Search patients..."
                            style={{ background: 'none', border: 'none', color: 'white', outline: 'none', width: '100%' }}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {patients.map((p) => (
                            <motion.div
                                key={p.id}
                                whileHover={{ scale: 1.02, background: 'rgba(59, 130, 246, 0.05)' }}
                                style={{
                                    padding: '1rem',
                                    borderRadius: '16px',
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid var(--border-glass)',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px'
                                }}
                            >
                                <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--brand-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
                                    {p.name[0]}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <h4 style={{ fontSize: '0.95rem', fontWeight: '700' }}>{p.name}</h4>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{p.age}y • {p.gender}</p>
                                </div>
                                <ChevronRight size={16} color="var(--text-muted)" />
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* History Timeline */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-xl)', background: 'var(--bg-surface)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '2rem' }}>
                            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                                <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--brand-primary), var(--brand-teal))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <User color="white" size={32} />
                                </div>
                                <div>
                                    <h2 style={{ fontSize: '1.5rem', fontWeight: '800' }}>John Doe</h2>
                                    <p style={{ color: 'var(--text-muted)' }}>ID: #PT-8892 • O+ Positive</p>
                                </div>
                            </div>
                            <button className="glass" style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Download size={18} /> Export Full Record
                            </button>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
                            <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Last Diagnosis</p>
                                <p style={{ fontWeight: '700' }}>Essential Hypertension</p>
                            </div>
                            <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Medications</p>
                                <p style={{ fontWeight: '700' }}>Amlodipine 5mg</p>
                            </div>
                            <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Allergies</p>
                                <p style={{ fontWeight: '700', color: 'var(--critical)' }}>None Reported</p>
                            </div>
                        </div>

                        <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1.5rem' }}>Consultation Timeline</h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', position: 'relative' }}>
                            <div style={{ position: 'absolute', left: '11px', top: '10px', bottom: '10px', width: '2px', background: 'var(--border-glass)' }} />

                            {[
                                { date: 'Feb 20, 2026', type: 'Clinical Consultation', notes: 'BP elevated (150/95). Prescribed Amlodipine.', doctor: 'Dr. Sarah Wilson' },
                                { date: 'Jan 12, 2026', type: 'Lab Test Review', notes: 'CBC and Metabolic panel within normal range.', doctor: 'Dr. Mike Chen' },
                                { date: 'Dec 05, 2025', type: 'Initial Screening', notes: 'Patient reported occasional dizziness.', doctor: 'Dr. Sarah Wilson' }
                            ].map((visit, i) => (
                                <div key={i} style={{ display: 'flex', gap: '1.5rem', position: 'relative', zIndex: 1 }}>
                                    <div style={{ minWidth: '24px', height: '24px', borderRadius: '50%', background: 'var(--bg-surface)', border: '2px solid var(--brand-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--brand-primary)' }} />
                                    </div>
                                    <div style={{ flex: 1, padding: '1.25rem', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid var(--border-glass)' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                            <span style={{ fontWeight: '700', color: 'var(--brand-teal)' }}>{visit.date}</span>
                                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{visit.type}</span>
                                        </div>
                                        <p style={{ fontSize: '0.9rem', marginBottom: '12px' }}>{visit.notes}</p>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                            <Activity size={14} /> Attended by {visit.doctor}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PatientHistory;
