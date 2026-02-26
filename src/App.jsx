import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Availability from './pages/Availability';
import Appointments from './pages/Appointments';
import LiveConsultations from './pages/LiveConsultations';
import BloodBank from './pages/BloodBank';
import Analytics from './pages/Analytics';
import PatientRecords from './pages/PatientRecords';
import Settings from './pages/Settings';
import BedManagement from './pages/BedManagement';
import DoctorDashboard from './pages/doctor/DoctorDashboard';
import LiveConsultation from './pages/doctor/LiveConsultation';
import MySchedule from './pages/doctor/MySchedule';
import PrescriptionManager from './pages/doctor/PrescriptionManager';
import PatientHistory from './pages/doctor/PatientHistory';
import SharedNotepad from './pages/doctor/SharedNotepad';
import SmartScript from './pages/doctor/SmartScript';
import Notifications from './pages/doctor/Notifications';
import { AuthProvider } from './context/AuthContext';
import { AppointmentProvider } from './context/AppointmentContext';
import { motion } from 'framer-motion';
import { Droplets } from 'lucide-react';
import './styles/global.css';

// Mock Login Page for development
const Login = () => (
    <div style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg-main)',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
    }}>
        {/* Decorative Background Glows */}
        <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '500px', height: '500px', background: 'radial-gradient(circle, var(--brand-primary) 0%, transparent 70%)', opacity: 0.1, zIndex: 0 }} />
        <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '600px', height: '600px', background: 'radial-gradient(circle, var(--brand-teal) 0%, transparent 70%)', opacity: 0.1, zIndex: 0 }} />

        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="glass"
            style={{
                maxWidth: '480px',
                width: '100%',
                padding: '4rem 3rem',
                position: 'relative',
                zIndex: 1,
                textAlign: 'center',
                borderRadius: 'var(--radius-xl)',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-glass)'
            }}
        >
            <div style={{
                width: '64px',
                height: '64px',
                background: 'linear-gradient(135deg, var(--brand-dark), var(--brand-primary))',
                borderRadius: 'var(--radius-lg)',
                margin: '0 auto 1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--shadow-lg)'
            }}>
                <Droplets color="white" size={32} />
            </div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '0.5rem', letterSpacing: '-1px' }}>vArogra</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1rem' }}>Enter your credentials to access the command center.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <input
                    type="email"
                    placeholder="Authorized Email"
                    className="glass"
                    style={{
                        width: '100%',
                        padding: '16px 20px',
                        borderRadius: 'var(--radius-lg)',
                        color: 'var(--text-primary)',
                        outline: 'none',
                        border: '1px solid var(--border-glass)',
                        fontSize: '1rem',
                        background: 'var(--bg-main)'
                    }}
                    defaultValue="admin@varogra.com"
                />
                <input
                    type="password"
                    placeholder="Secure Protocol Key"
                    className="glass"
                    style={{
                        width: '100%',
                        padding: '16px 20px',
                        borderRadius: 'var(--radius-lg)',
                        color: 'var(--text-primary)',
                        outline: 'none',
                        border: '1px solid var(--border-glass)',
                        fontSize: '1rem',
                        background: 'var(--bg-main)'
                    }}
                    defaultValue="password"
                />
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => window.location.href = '/'}
                    className="btn-premium"
                    style={{ padding: '16px', fontSize: '1rem', marginTop: '1rem' }}
                >
                    Establish Secure Link
                </motion.button>
            </div>

            <p style={{ marginTop: '3rem', fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.5px' }}>
                © 2026 VAROGRA QUANTUM HEALTHCARE • ENCRYPTED SESSION
            </p>
        </motion.div>
    </div>
);

const App = () => {
    return (
        <AuthProvider>
            <AppointmentProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="/login" element={<Login />} />
                        <Route path="/" element={<Layout />}>
                            <Route index element={<DoctorDashboard />} />
                            <Route path="availability" element={<Availability />} />
                            <Route path="appointments" element={<Appointments />} />
                            <Route path="live" element={<LiveConsultation />} />
                            <Route path="schedule" element={<MySchedule />} />
                            <Route path="prescriptions" element={<PrescriptionManager />} />
                            <Route path="blood-bank" element={<BloodBank />} />
                            <Route path="reports" element={<Analytics />} />
                            <Route path="records" element={<PatientHistory />} />
                            <Route path="notepad" element={<SharedNotepad />} />
                            <Route path="notifications" element={<Notifications />} />
                            <Route path="smartscript" element={<SmartScript />} />
                            <Route path="beds" element={<BedManagement />} />
                            <Route path="settings" element={<Settings />} />
                        </Route>
                        <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                </BrowserRouter>
            </AppointmentProvider>
        </AuthProvider>
    );
};

export default App;
