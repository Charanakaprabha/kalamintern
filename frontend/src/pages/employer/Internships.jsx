import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';

const Internships = () => {
    const [user, setUser] = useState(null);
    const [internships, setInternships] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('token');
            const storedUser = JSON.parse(localStorage.getItem('user'));

            if (!token || !storedUser || storedUser.role !== 'employer') {
                navigate('/login');
                return;
            }

            setUser(storedUser);

            try {
                // Fetch our existing dashboard data to get internships
                const response = await fetch('http://localhost:3000/api/employer/dashboard', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await response.json();

                if (data.success) {
                    // This is a bit of a hack since we don't have a GET /internships route for employers yet,
                    // but we can parse it from the dashboard stats for now or just let them post.
                    // For the sake of this demo, we'll just allow posting.
                }
            } catch (error) {
                console.error('Error loading data:', error);
            }
        };

        checkAuth();
    }, [navigate]);

    const handlePostInternship = async (e) => {
        e.preventDefault();
        setMessage('');

        const token = localStorage.getItem('token');
        try {
            const response = await fetch('http://localhost:3000/api/employer/internship', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ title, description })
            });

            const data = await response.json();

            if (data.success) {
                setMessage('Internship posted successfully!');
                setTitle('');
                setDescription('');
            } else {
                setMessage(data.message || 'Failed to post internship.');
            }
        } catch (error) {
            setMessage('Server error while posting internship.');
        }
    };

    if (!user) return <div>Loading...</div>;

    return (
        <div className="dashboard-layout">
            <Sidebar role="employer" />

            <div className="dashboard-content">
                <div className="dashboard-header">
                    <h1>MANAGE INTERNSHIPS</h1>
                </div>

                <div className="dashboard-body">
                    <div className="section-card" style={{ maxWidth: '600px', margin: '0 auto' }}>
                        <h2>Post New Internship</h2>
                        {message && <div style={{ color: message.includes('success') ? 'green' : 'red', marginBottom: '1rem' }}>{message}</div>}
                        <form onSubmit={handlePostInternship} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <div className="form-group">
                                <label>Job Title</label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                    className="form-control"
                                    placeholder="e.g. Frontend Developer Intern"
                                />
                            </div>
                            <div className="form-group">
                                <label>Description & Requirements</label>
                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    required
                                    className="form-control"
                                    rows="5"
                                    placeholder="Describe the role, responsibilities, and required skills..."
                                />
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ marginTop: '10px' }}>
                                Post Internship
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Internships;
