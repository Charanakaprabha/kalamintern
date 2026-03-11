import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header className="header">
            <div className="container header-container">
                <div className="logo">
                    <div className="logo-icon">V</div>
                    <Link to="/">Vidyarthi Academy</Link>
                </div>
                <nav className="nav">
                    <Link to="/" className="nav-link">Home</Link>
                    <a href="#vision" className="nav-link">Vision 2020</a>
                    <a href="#programs" className="nav-link">Programs</a>
                    <a href="#contact" className="nav-link">Contact</a>
                    <Link to="/login" className="btn btn-secondary">Login</Link>
                    <Link to="/signup" className="btn btn-primary">Sign Up</Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;
