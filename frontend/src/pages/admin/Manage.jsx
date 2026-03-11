import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';

const Manage = () => {
    const [user, setUser] = useState(null);
    const [employers, setEmployers] = useState([]);
    const [message, setMessage] = useState('');
    const navigate = useNavigate();
    const location = useLocation();

    // Parse the section query parameter
    const queryParams = new URLSearchParams(location.search);
    const section = queryParams.get('section') || 'employers';

    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('token');
            const storedUser = JSON.parse(localStorage.getItem('user'));

            if (!token || !storedUser || storedUser.role !== 'admin') {
                navigate('/login');
                return;
            }

            setUser(storedUser);

            if (section === 'employers') {
                fetchPendingEmployers(token);
            }
        };

        checkAuth();
    }, [navigate, section]);

    const fetchPendingEmployers = async (token) => {
        try {
            // Reusing the dashboard endpoint to just extract pending employers
            const response = await fetch('http://localhost:3000/api/admin/dashboard', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await response.json();

            if (data.success) {
                // Since our dashboard route doesn't return the raw array of users, let's just make a dedicated route or mock it.
                // For this demo, let's fetch all users from a mock route we'll add, or we can just show a button to manually approve a test ID.
                // Actually, let's just create a new admin route to fetch pending employers, we'll write the frontend first.
                fetch('http://localhost:3000/api/admin/pending-employers', {
                    headers: { 'Authorization': `Bearer ${token}` }
                })
                    .then(res => res.json())
                    .then(resData => {
                        if (resData.success) {
                            setEmployers(resData.data);
                        }
                    });
            }
        } catch (error) {
            console.error('Error loading data:', error);
        }
    };

    const handleApprove = async (employerId) => {
        setMessage('');
        const token = localStorage.getItem('token');

        try {
            const response = await fetch('http://localhost:3000/api/admin/approve-employer', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ employerId })
            });

            const data = await response.json();

            if (data.success) {
                setMessage('Employer approved successfully!');
                setEmployers(employers.filter(e => e._id !== employerId));
            } else {
                setMessage(data.message || 'Failed to approve.');
            }
        } catch (error) {
            setMessage('Server error while approving.');
        }
    };

    if (!user) return <div>Loading...</div>;

    return (
        <div className="dashboard-layout">
            <Sidebar role="admin" />

            <div className="dashboard-content">
                <div className="dashboard-header">
                    <h1>MANAGE PORTAL : {section.toUpperCase()}</h1>
                </div>

                <div className="dashboard-body">
                    {message && <div style={{ color: message.includes('success') ? 'green' : 'red', marginBottom: '1rem', padding: '10px', background: '#e8f5e9', borderRadius: '4px' }}>{message}</div>}

                    {section === 'employers' ? (
                        <div className="applications-grid">
                            {employers.length === 0 ? (
                                <p className="text-center">No pending employers.</p>
                            ) : (
                                employers.map(employer => (
                                    <div key={employer._id} className="application-item" style={{ marginBottom: '16px' }}>
                                        <div className="app-info">
                                            <h4>{employer.companyName || 'Unknown Company'}</h4>
                                            <p style={{ color: 'var(--color-text-muted)' }}>{employer.name} ({employer.email})</p>
                                        </div>
                                        <div className="app-status" style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--color-glass-border)', textAlign: 'right' }}>
                                            <button onClick={() => handleApprove(employer._id)} className="btn btn-secondary" style={{ padding: '8px 16px', background: '#4caf50', border: 'none', color: 'white' }}>Approve</button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    ) : (
                        <div className="section-card">
                            <h2 style={{ color: 'var(--color-primary)' }}>Coming Soon</h2>
                            <p>Management for {section} is under construction.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Manage;
