import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const [stats, setStats] = useState({ totalApplications: 0, certificates: 0, trainingsEnrolled: 0 });
    const [applications, setApplications] = useState([]);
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

            try {
                const response = await fetch('http://localhost:3000/api/student/dashboard', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await response.json();

                if (data.success) {
                    setStats(data.data.stats);
                    setApplications(data.data.applications);
                }
            } catch (error) {
                console.error('Error loading dashboard data:', error);
            }
        };

        checkAuth();
    }, [navigate]);

    if (!user) return <div>Loading...</div>;

    return (
        <div className="dashboard-layout">
            <Sidebar role="student" />

            <div className="dashboard-content">
                <div className="dashboard-header">
                    <h1>DASHBOARD</h1>
                    <div className="user-profile">
                        <span>{user.name}</span>
                    </div>
                </div>

                <div className="dashboard-body">
                    {/* Stats Cards */}
                    <div className="stats-grid">
                        <div className="stat-card">
                            <h3>{stats.totalApplications}</h3>
                            <p>Total Applications</p>
                        </div>
                        <div className="stat-card">
                            <h3>{stats.certificates}</h3>
                            <p>Certificates</p>
                        </div>
                        <div className="stat-card">
                            <h3>{stats.trainingsEnrolled}</h3>
                            <p>Trainings Enrolled</p>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="section-card">
                        <h2>QUICK ACTIONS</h2>
                        <div className="action-buttons">
                            <button onClick={() => navigate('/student/internship')} className="btn btn-primary">Browse Internships</button>
                            <button onClick={() => navigate('/student/training')} className="btn btn-secondary">Explore Training</button>
                            <button onClick={() => navigate('/student/career')} className="btn btn-secondary">Career Counseling</button>
                        </div>
                    </div>

                    {/* Recent Applications */}
                    <div className="section-card">
                        <h2>RECENT APPLICATIONS</h2>
                        <div>
                            {applications.length === 0 ? (
                                <p>No applications yet. Start applying!</p>
                            ) : (
                                applications.map(app => (
                                    <div key={app._id} className="application-item">
                                        <h4>{app.internship?.title || 'Unknown Internship'}</h4>
                                        <p>Status: <span className={`status-badge ${app.status}`}>{app.status}</span></p>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
