import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    FileText,
    Plus,
    Download,
    Printer,
    Trash2,
    Search,
    User,
    Clipboard
} from 'lucide-react';

const PrescriptionManager = () => {
    const [prescriptions, setPrescriptions] = useState([
        { id: 1, patient: 'John Doe', date: '2026-02-26', status: 'Active' },
        { id: 2, patient: 'Jane Smith', date: '2026-02-25', status: 'Completed' },
    ]);

    const templates = [
        'Common Cold & Fever',
        'Hypertension Follow-up',
        'Diabetes Maintenance',
        'Post-Op Recovery'
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem' }}>Prescriptions</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Manage and create digital prescriptions for your patients.</p>
                </div>
                <button className="btn-premium" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Plus size={20} /> Create New Prescription
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '1.5rem' }}>
                {/* Prescription List */}
                <div className="glass" style={{ padding: '1.5rem', borderRadius: 'var(--radius-xl)', background: 'var(--bg-surface)' }}>
                    <div style={{ display: 'flex', backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '12px', padding: '10px 16px', marginBottom: '1.5rem', border: '1px solid var(--border-glass)' }}>
                        <Search size={20} color="var(--text-muted)" style={{ marginRight: '12px' }} />
                        <input
                            type="text"
                            placeholder="Search by patient name or prescription ID..."
                            style={{ background: 'none', border: 'none', color: 'white', outline: 'none', width: '100%' }}
                        />
                    </div>

                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-glass)' }}>
                                <th style={{ padding: '12px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Patient Name</th>
                                <th style={{ padding: '12px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Date Issued</th>
                                <th style={{ padding: '12px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Status</th>
                                <th style={{ padding: '12px', color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {prescriptions.map((p) => (
                                <tr key={p.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                                    <td style={{ padding: '16px 12px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <User size={16} color="var(--brand-primary)" />
                                            </div>
                                            <span style={{ fontWeight: '600' }}>{p.patient}</span>
                                        </div>
                                    </td>
                                    <td style={{ padding: '16px 12px', color: 'var(--text-muted)' }}>{p.date}</td>
                                    <td style={{ padding: '16px 12px' }}>
                                        <span style={{
                                            padding: '4px 12px',
                                            borderRadius: '20px',
                                            fontSize: '0.75rem',
                                            background: p.status === 'Active' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255,255,255,0.05)',
                                            color: p.status === 'Active' ? 'var(--brand-teal)' : 'var(--text-muted)',
                                            border: p.status === 'Active' ? '1px solid rgba(16, 185, 129, 0.2)' : '1px solid transparent'
                                        }}>
                                            {p.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '16px 12px', textAlign: 'right' }}>
                                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                                            <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><Printer size={18} /></button>
                                            <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><Download size={18} /></button>
                                            <button style={{ background: 'none', border: 'none', color: 'var(--critical)', cursor: 'pointer' }}><Trash2 size={18} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Quick Templates */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="glass" style={{ padding: '1.5rem', borderRadius: 'var(--radius-xl)', background: 'var(--bg-surface)' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Clipboard size={18} color="var(--brand-primary)" /> Smart Templates
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {templates.map((t, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ x: 5 }}
                                    style={{
                                        padding: '12px',
                                        borderRadius: '10px',
                                        background: 'rgba(255,255,255,0.03)',
                                        border: '1px solid var(--border-glass)',
                                        cursor: 'pointer',
                                        fontSize: '0.9rem',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center'
                                    }}
                                >
                                    {t}
                                    <Plus size={14} color="var(--text-muted)" />
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="glass" style={{ padding: '1.5rem', borderRadius: 'var(--radius-xl)', background: 'var(--bg-surface)', textAlign: 'center' }}>
                        <div style={{ padding: '1.5rem', background: 'rgba(59, 130, 246, 0.05)', borderRadius: '16px', border: '1px solid rgba(59, 130, 246, 0.2)', marginBottom: '1rem' }}>
                            <FileText size={40} color="var(--brand-primary)" style={{ margin: '0 auto 0.5rem' }} />
                            <h4 style={{ fontSize: '0.9rem', fontWeight: '700' }}>Need Custom Header?</h4>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>Update your clinic letterhead in settings.</p>
                        </div>
                        <button style={{ background: 'none', border: 'none', color: 'var(--brand-primary)', fontWeight: '600', fontSize: '0.85rem', cursor: 'pointer' }}>Edit Settings</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrescriptionManager;
