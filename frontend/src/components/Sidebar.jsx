import { Link, useLocation, useNavigate } from 'react-router-dom';

const Sidebar = ({ role }) => {
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = (e) => {
        e.preventDefault();
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/');
    };

    const isActive = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    return (
        <aside className="sidebar" id="sidebar">
            <div className="sidebar-header" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div className="logo-icon" style={{ width: '30px', height: '30px', fontSize: '14px', borderRadius: '50%' }}>V</div>
                <h2>Vidyarthi</h2>
            </div>
            <nav className="sidebar-nav">
                <Link to={`/${role}/dashboard`} className={`sidebar-link ${isActive(`/${role}/dashboard`)}`}>
                    <span>Dashboard</span>
                </Link>

                {role === 'student' && (
                    <>
                        <Link to="/student/internship" className={`sidebar-link ${isActive('/student/internship')}`}>
                            <span>Internships</span>
                        </Link>
                        <Link to="/student/training" className={`sidebar-link ${isActive('/student/training')}`}>
                            <span>Training</span>
                        </Link>
                        <Link to="/student/mentorship" className={`sidebar-link ${isActive('/student/mentorship')}`}>
                            <span>Mentorship</span>
                        </Link>
                        <Link to="/student/fellowship" className={`sidebar-link ${isActive('/student/fellowship')}`}>
                            <span>Fellowship</span>
                        </Link>
                        <Link to="/student/career" className={`sidebar-link ${isActive('/student/career')}`}>
                            <span>Career Counseling</span>
                        </Link>
                        <Link to="/student/certificate" className={`sidebar-link ${isActive('/student/certificate')}`}>
                            <span>Certificates</span>
                        </Link>
                        <Link to="/student/feedback" className={`sidebar-link ${isActive('/student/feedback')}`}>
                            <span>Feedback</span>
                        </Link>
                    </>
                )}

                {role === 'employer' && (
                    <Link to="/employer/internships" className={`sidebar-link ${isActive('/employer/internships')}`}>
                        <span>Manage Internships</span>
                    </Link>
                )}

                {role === 'admin' && (
                    <Link to="/admin/manage" className={`sidebar-link ${isActive('/admin/manage')}`}>
                        <span>Manage Portal</span>
                    </Link>
                )}

                <a href="#" onClick={handleLogout} className="sidebar-link logout-link">
                    <span>Logout</span>
                </a>
            </nav>
        </aside>
    );
};

export default Sidebar;
