import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Clock,
    User,
    FileText,
    Mic,
    Upload,
    CheckCircle2,
    AlertCircle,
    ChevronRight,
    Search,
    History,
    FileBarChart,
    PlusCircle,
    BookOpen,
    Play,
    Users,
    Paperclip
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { doctorService } from '../../services/doctorService';

const LiveConsultation = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [liveQueue, setLiveQueue] = useState([]);
    const [activeSession, setActiveSession] = useState(null);
    const [timer, setTimer] = useState(0);
    const [notes, setNotes] = useState('');
    const [diagnosis, setDiagnosis] = useState('');
    const intervalRef = useRef(null);

    // Mock patient details for snapshot (would come from DB in production)
    const patientDetails = {
        name: activeSession?.patientName || 'No Patient',
        age: activeSession?.age || '--',
        gender: activeSession?.gender || '--',
        bloodGroup: 'O+',
        allergies: ['Peanuts', 'Penicillin'],
        isCritical: true,
        summary: 'History of chronic hypertension. Last visit 3 weeks ago.'
    };

    useEffect(() => {
        if (!user) return;
        return doctorService.subscribeToLiveQueue(user.uid, (data) => {
            setLiveQueue(data);
            const active = data.find(c => c.status === 'active');
            setActiveSession(active);
            if (active && !intervalRef.current) {
                startTimer();
            } else if (!active) {
                stopTimer();
            }
        });
    }, [user]);

    const startTimer = () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = setInterval(() => {
            setTimer(prev => prev + 1);
        }, 1000);
    };

    const stopTimer = () => {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        setTimer(0);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleComplete = async () => {
        if (!activeSession) return;
        await doctorService.completeConsultation(activeSession.id, notes, diagnosis);
        setNotes('');
        setDiagnosis('');
    };

    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: '300px 1fr 300px',
            gap: '1.5rem',
            height: 'calc(100vh - 160px)',
            overflow: 'hidden'
        }}>
            {/* 🔹 Left Panel (Patient Snapshot) */}
            <div className="glass" style={{ padding: '1.5rem', borderRadius: 'var(--radius-xl)', background: 'var(--bg-surface)', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--brand-primary), var(--brand-teal))', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', color: 'white' }}>
                        <User size={40} />
                    </div>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '800' }}>{patientDetails.name}</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{patientDetails.age}y • {patientDetails.gender}</p>
                    {patientDetails.isCritical && (
                        <div style={{ marginTop: '8px' }}>
                            <span style={{ padding: '4px 12px', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--critical)', borderRadius: '12px', fontSize: '0.7rem', fontWeight: '800', textTransform: 'uppercase' }}>Critical Risk</span>
                        </div>
                    )}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
                        <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Blood Group</p>
                        <p style={{ fontWeight: '700' }}>{patientDetails.bloodGroup}</p>
                    </div>
                    <div style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
                        <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Patient ID</p>
                        <p style={{ fontWeight: '700' }}>#{activeSession?.tokenNumber || '---'}</p>
                    </div>
                </div>

                <div>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: '700', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <AlertCircle size={14} color="var(--critical)" /> Allergies
                    </h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {patientDetails.allergies.map(a => (
                            <span key={a} style={{ padding: '4px 10px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', fontSize: '0.75rem' }}>{a}</span>
                        ))}
                    </div>
                </div>

                <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: '700', marginBottom: '10px' }}>Visit Summary</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>{patientDetails.summary}</p>
                </div>
            </div>

            {/* 🔹 Center Panel (Consultation Area) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', overflow: 'hidden' }}>
                {/* Top: Timer & Progress */}
                <div className="glass" style={{ padding: '1.5rem', borderRadius: 'var(--radius-xl)', background: 'var(--bg-surface)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{ padding: '8px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '10px', color: 'var(--brand-primary)' }}>
                                <Clock size={24} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: '800', lineHeight: 1 }}>{formatTime(timer)}</h3>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Session Timer</p>
                            </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--brand-teal)' }}>85% Complete</p>
                            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Est. End: 4:30 PM</p>
                        </div>
                    </div>
                    <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden' }}>
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: '85%' }}
                            style={{ height: '100%', background: 'linear-gradient(90deg, var(--brand-primary), var(--brand-teal))' }}
                        />
                    </div>
                </div>

                {/* Middle: Notes Editor */}
                <div className="glass" style={{ flex: 1, padding: '2rem', borderRadius: 'var(--radius-xl)', background: 'var(--bg-surface)', display: 'flex', flexDirection: 'column', gap: '1.5rem', overflow: 'hidden' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <FileText size={20} color="var(--brand-primary)" /> Clinical Observations
                        </h3>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button className="glass" style={{ padding: '8px 16px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Mic size={16} /> Voice-to-Text
                            </button>
                            <button className="glass" style={{ padding: '8px 16px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Paperclip size={16} /> Attach
                            </button>
                        </div>
                    </div>
                    <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Write detailed clinical notes here..."
                        style={{ flex: 1, background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-glass)', borderRadius: '16px', padding: '1.5rem', color: 'white', fontSize: '1.1rem', resize: 'none', outline: 'none', lineHeight: '1.6' }}
                    />
                </div>

                {/* Bottom: Actions */}
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                    <button
                        onClick={() => doctorService.updateConsultationStatus(activeSession.id, 'escalated')}
                        className="glass"
                        style={{ flex: 1, padding: '1.25rem', color: 'var(--critical)', fontWeight: '700', borderRadius: 'var(--radius-lg)' }}
                    >
                        Escalate Emergency
                    </button>
                    <button
                        onClick={handleComplete}
                        className="btn-premium"
                        style={{ flex: 2, padding: '1.25rem', fontSize: '1.1rem' }}
                        disabled={!activeSession}
                    >
                        Mark Complete
                    </button>
                </div>
            </div>

            {/* 🔹 Right Panel (Quick Actions) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div className="glass" style={{ padding: '1.5rem', borderRadius: 'var(--radius-xl)', background: 'var(--bg-surface)' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1.5rem' }}>Quick Actions</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {[
                            { icon: History, label: 'Patient History', color: 'var(--brand-primary)', path: '/doctor/records' },
                            { icon: FileBarChart, label: 'Lab Reports', color: 'var(--brand-teal)', path: '#' },
                            { icon: PlusCircle, label: 'Add Prescription', color: 'var(--brand-primary)', path: '/doctor/prescriptions' },
                            { icon: BookOpen, label: 'Open Notepad', color: 'var(--brand-teal)', path: '/doctor/notepad' },
                        ].map((action, i) => (
                            <button
                                key={i}
                                onClick={() => action.path !== '#' && navigate(action.path)}
                                style={{
                                    width: '100%',
                                    padding: '12px 16px',
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid var(--border-glass)',
                                    borderRadius: '12px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    cursor: 'pointer',
                                    color: 'white'
                                }}
                            >
                                <action.icon size={18} color={action.color} />
                                <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{action.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="glass" style={{ flex: 1, padding: '1.5rem', borderRadius: 'var(--radius-xl)', background: 'var(--bg-surface)', overflowY: 'auto' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1.5rem' }}>Queue ({liveQueue.length})</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {liveQueue.map((patient) => (
                            <div
                                key={patient.id}
                                style={{
                                    padding: '12px',
                                    borderRadius: '12px',
                                    background: patient.status === 'active' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(255,255,255,0.02)',
                                    border: patient.status === 'active' ? '1px solid var(--brand-primary)' : '1px solid var(--border-glass)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px'
                                }}
                            >
                                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: '800' }}>
                                    #{patient.tokenNumber}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <p style={{ fontSize: '0.85rem', fontWeight: '600' }}>{patient.patientName}</p>
                                    <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{patient.type}</p>
                                </div>
                                {patient.status === 'pending' && (
                                    <button
                                        onClick={() => doctorService.updateConsultationStatus(patient.id, 'active')}
                                        style={{ background: 'none', border: 'none', color: 'var(--brand-teal)', cursor: 'pointer' }}
                                    >
                                        <Play size={16} />
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LiveConsultation;
