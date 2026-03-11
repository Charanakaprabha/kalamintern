import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-section">
                    <div className="logo" style={{ marginBottom: '16px' }}>
                        <div className="logo-icon">V</div>
                        <h3 style={{ margin: 0, fontFamily: 'var(--font-heading)', background: 'linear-gradient(90deg, #fff, var(--color-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                            Vidyarthi Academy
                        </h3>
                    </div>
                    <p>"Learning gives creativity, creativity leads to thinking, thinking provides knowledge, knowledge makes you great."</p>
                    <p style={{ marginTop: '8px', color: 'var(--color-secondary)', fontWeight: 600 }}>- Dr. A.P.J. Abdul Kalam</p>
                </div>
                <div className="footer-section">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><a href="#vision">Vision 2020</a></li>
                        <li><a href="#programs">Engineering Programs</a></li>
                        <li><Link to="/login">Student Portal</Link></li>
                    </ul>
                </div>
                <div className="footer-section">
                    <h4>Contact Us</h4>
                    <p>Email: ignite@vidyarthiacademy.com</p>
                    <p>Phone: +91 98765 43210</p>
                    <p style={{ marginTop: '16px' }}>Empowering the next generation of engineers to build a developed nation.</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Vidyarthi Academy. Igniting Minds. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
