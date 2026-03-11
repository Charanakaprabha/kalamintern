import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const [stats, setStats] = useState({ totalInternships: 0, activeInternships: 0, totalApplications: 0, shortlisted: 0 });
    const [applications, setApplications] = useState([]);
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
                const response = await fetch('http://localhost:3000/api/employer/dashboard', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await response.json();

                if (data.success) {
                    setStats(data.data.stats);
                    setApplications(data.data.recentApplications || []);
                }
            } catch (error) {
                console.error('Error loading dashboard data:', error);
            }
        };

        checkAuth();
    }, [navigate]);

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    };

    const viewApplication = (id) => {
        alert('View application details: ' + id);
    };

    if (!user) return <div>Loading...</div>;

    return (
        <div className="dashboard-layout">
            <Sidebar role="employer" />

            <div className="dashboard-content">
                <div className="dashboard-header">
                    <h1>EMPLOYER DASHBOARD</h1>
                    <div className="user-profile">
                        <span>{user.name}</span>
                    </div>
                </div>

                <div className="dashboard-body">
                    {/* Stats Overview */}
                    <div className="stats-grid">
                        <div className="stat-card">
                            <h3>{stats.totalInternships}</h3>
                            <p>Total Internships</p>
                        </div>
                        <div className="stat-card">
                            <h3>{stats.activeInternships}</h3>
                            <p>Active Internships</p>
                        </div>
                        <div className="stat-card">
                            <h3>{stats.totalApplications}</h3>
                            <p>Total Applications</p>
                        </div>
                        <div className="stat-card">
                            <h3>{stats.shortlisted || 0}</h3>
                            <p>Shortlisted</p>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="section-card">
                        <h2>QUICK ACTIONS</h2>
                        <div className="action-buttons">
                            <button onClick={() => navigate('/employer/internships')} className="btn btn-primary">Post New Internship</button>
                            <button onClick={() => navigate('/employer/internships')} className="btn btn-secondary">View Applications</button>
                            <button onClick={() => navigate('/employer/internships')} className="btn btn-secondary">Manage Internships</button>
                        </div>
                    </div>

                    {/* Recent Applications */}
                    <div className="section-card">
                        <h2>RECENT APPLICATIONS</h2>
                        <div>
                            {applications.length === 0 ? (
                                <p className="text-center" style={{ color: 'var(--color-text-muted)' }}>No recent applications</p>
                            ) : (
                                <div className="applications-grid">
                                    {applications.map(app => (
                                        <div key={app._id} className="application-item">
                                            <div className="app-info">
                                                <h4>{app.student?.name || 'Unknown Student'}</h4>
                                                <p style={{ color: 'var(--color-text-muted)' }}>{app.internship?.title || 'Unknown Internship'}</p>
                                                <p className="app-date" style={{ fontSize: '12px', marginTop: '8px' }}>Applied: {formatDate(app.createdAt)}</p>
                                            </div>
                                            <div className="app-status" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--color-glass-border)' }}>
                                                <span className={`status-badge ${app.status}`}>{app.status}</span>
                                                <button onClick={() => viewApplication(app._id)} className="btn btn-secondary" style={{ padding: '4px 12px', fontSize: '13px' }}>View</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
