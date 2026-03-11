import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';

const Internships = () => {
    const [user, setUser] = useState(null);
    const [internships, setInternships] = useState([]);
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('token');
            const storedUser = JSON.parse(localStorage.getItem('user'));

            if (!token || !storedUser || storedUser.role !== 'student') {
                navigate('/login');
                return;
            }

            setUser(storedUser);
            fetchInternships(token);
        };

        checkAuth();
    }, [navigate]);

    const fetchInternships = async (token) => {
        try {
            const response = await fetch('http://localhost:3000/api/student/internships', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await response.json();

            if (data.success) {
                setInternships(data.data);
            }
        } catch (error) {
            console.error('Error loading internships:', error);
        }
    };

    const handleApply = async (internshipId) => {
        setMessage('');
        const token = localStorage.getItem('token');

        try {
            const response = await fetch('http://localhost:3000/api/student/apply', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ internshipId })
            });

            const data = await response.json();

            if (data.success) {
                setMessage('Applied successfully!');
            } else {
                setMessage(data.message || 'Failed to apply.');
            }
        } catch (error) {
            setMessage('Server error while applying.');
        }
    };

    if (!user) return <div>Loading...</div>;

    return (
        <div className="dashboard-layout">
            <Sidebar role="student" />

            <div className="dashboard-content">
                <div className="dashboard-header">
                    <h1>AVAILABLE INTERNSHIPS</h1>
                </div>

                <div className="dashboard-body">
                    {message && <div style={{ color: message.includes('success') ? 'green' : 'red', marginBottom: '1rem', padding: '10px', background: '#e8f5e9', borderRadius: '4px' }}>{message}</div>}

                    <div className="applications-grid">
                        {internships.length === 0 ? (
                            <p className="text-center">No active internships available at the moment.</p>
                        ) : (
                            internships.map(internship => (
                                <div key={internship._id} className="application-item" style={{ marginBottom: '16px' }}>
                                    <div className="app-info">
                                        <h4>{internship.title}</h4>
                                        <p style={{ color: 'var(--color-text-muted)' }}>{internship.company}</p>
                                        <p style={{ marginTop: '10px', fontSize: '14px' }}>{internship.description}</p>
                                    </div>
                                    <div className="app-status" style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--color-glass-border)', textAlign: 'right' }}>
                                        <button onClick={() => handleApply(internship._id)} className="btn btn-primary" style={{ padding: '8px 16px' }}>Apply Now</button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Internships;
