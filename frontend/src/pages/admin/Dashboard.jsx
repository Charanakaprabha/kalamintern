import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const [stats, setStats] = useState({
        totalStudents: 0,
        totalEmployers: 0,
        pendingEmployers: 0,
        totalInternships: 0,
        activeInternships: 0,
        totalApplications: 0,
        certificatesIssued: 0,
        pendingCertificates: 0,
        totalTrainings: 0,
        totalFellowships: 0
    });
    const navigate = useNavigate();

    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('token');
            const storedUser = JSON.parse(localStorage.getItem('user'));

            if (!token || !storedUser || storedUser.role !== 'admin') {
                navigate('/login');
                return;
            }

            setUser(storedUser);

            try {
                const response = await fetch('http://localhost:3000/api/admin/dashboard', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await response.json();

                if (data.success) {
                    setStats(data.data);
                }
            } catch (error) {
                console.error('Error loading dashboard data:', error);
            }
        };

        checkAuth();
    }, [navigate]);

    const goToManage = (section) => {
        navigate(`/admin/manage?section=${section}`);
    };

    if (!user) return <div>Loading...</div>;

    return (
        <div className="dashboard-layout">
            <Sidebar role="admin" />

            <div className="dashboard-content">
                <div className="dashboard-header">
                    <h1>ADMIN DASHBOARD</h1>
                    <div className="user-profile">
                        <span>{user.name}</span>
                    </div>
                </div>

                <div className="dashboard-body">
                    {/* Main Stats Grid */}
                    <div className="stats-grid">
                        <div className="stat-card">
                            <h3>{stats.totalStudents || 0}</h3>
                            <p>Total Students</p>
                        </div>
                        <div className="stat-card">
                            <h3>{stats.totalEmployers || 0}</h3>
                            <p>Total Employers</p>
                        </div>
                        <div className="stat-card">
                            <h3>{stats.pendingEmployers || 0}</h3>
                            <p>Pending Approvals</p>
                        </div>
                        <div className="stat-card">
                            <h3>{stats.totalInternships || 0}</h3>
                            <p>Total Internships</p>
                        </div>
                    </div>

                    {/* Secondary Stats */}
                    <div className="stats-grid" style={{ marginBottom: '32px' }}>
                        <div className="stat-card">
                            <h3>{stats.activeInternships || 0}</h3>
                            <p>Active Internships</p>
                        </div>
                        <div className="stat-card">
                            <h3>{stats.totalApplications || 0}</h3>
                            <p>Applications</p>
                        </div>
                        <div className="stat-card">
                            <h3>{stats.certificatesIssued || 0}</h3>
                            <p>Certificates Issued</p>
                        </div>
                        <div className="stat-card">
                            <h3>{stats.pendingCertificates || 0}</h3>
                            <p>Pending Certificates</p>
                        </div>
                        <div className="stat-card">
                            <h3>{stats.totalTrainings || 0}</h3>
                            <p>Training Programs</p>
                        </div>
                        <div className="stat-card">
                            <h3>{stats.totalFellowships || 0}</h3>
                            <p>Fellowships</p>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="section-card">
                        <h2>QUICK ACTIONS</h2>
                        <div className="programs-grid">
                            <button onClick={() => goToManage('users')} className="program-card" style={{ cursor: 'pointer', textAlign: 'left', border: 'none' }}>
                                <div className="program-icon">👥</div>
                                <h3 style={{ margin: 0 }}>Manage Users</h3>
                            </button>

                            <button onClick={() => goToManage('employers')} className="program-card" style={{ cursor: 'pointer', textAlign: 'left', border: 'none' }}>
                                <div className="program-icon">✓</div>
                                <h3 style={{ margin: 0 }}>Approve Employers</h3>
                            </button>

                            <button onClick={() => goToManage('internships')} className="program-card" style={{ cursor: 'pointer', textAlign: 'left', border: 'none' }}>
                                <div className="program-icon">💼</div>
                                <h3 style={{ margin: 0 }}>Manage Internships</h3>
                            </button>

                            <button onClick={() => goToManage('certificates')} className="program-card" style={{ cursor: 'pointer', textAlign: 'left', border: 'none' }}>
                                <div className="program-icon">🎓</div>
                                <h3 style={{ margin: 0 }}>Approve Certificates</h3>
                            </button>

                            <button onClick={() => goToManage('trainings')} className="program-card" style={{ cursor: 'pointer', textAlign: 'left', border: 'none' }}>
                                <div className="program-icon">📚</div>
                                <h3 style={{ margin: 0 }}>Create Training</h3>
                            </button>

                            <button onClick={() => goToManage('fellowships')} className="program-card" style={{ cursor: 'pointer', textAlign: 'left', border: 'none' }}>
                                <div className="program-icon">🏆</div>
                                <h3 style={{ margin: 0 }}>Create Fellowship</h3>
                            </button>

                            <button onClick={() => goToManage('feedback')} className="program-card" style={{ cursor: 'pointer', textAlign: 'left', border: 'none' }}>
                                <div className="program-icon">💬</div>
                                <h3 style={{ margin: 0 }}>Review Feedback</h3>
                            </button>

                            <button onClick={() => goToManage('settings')} className="program-card" style={{ cursor: 'pointer', textAlign: 'left', border: 'none' }}>
                                <div className="program-icon">⚙️</div>
                                <h3 style={{ margin: 0 }}>System Settings</h3>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
