import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div>
            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-container">
                    <div className="hero-content">
                        <span className="hero-badge">🚀 Empowering the Next Generation</span>
                        <h1 className="hero-title">
                            Engineering the <span>Future</span>
                        </h1>
                        <p className="hero-subtitle">
                            Join Vidyarthi Academy to bridge the gap between academic learning and industry demands. Build your technical skills, gain practical experience, and ignite your engineering career.
                        </p>
                        <div className="hero-buttons">
                            <Link to="/signup" className="btn btn-primary btn-large">Start Your Journey</Link>
                            <a href="#vision" className="btn btn-secondary btn-large">Discover Vision 2020</a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision Section */}
            <section className="section" id="vision">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Our Ideology</span>
                        <h2 className="section-title">Igniting Minds for a Developed Nation</h2>
                        <p>Inspired by Dr. A.P.J. Abdul Kalam's Vision 2020, we believe that education combined with technology and practical application is the key to transforming India into a developed nation.</p>
                    </div>

                    <div className="stats-grid">
                        <div className="stat-card">
                            <h3>5000+</h3>
                            <p>Engineers Trained</p>
                        </div>
                        <div className="stat-card">
                            <h3>500+</h3>
                            <p>Tech Partners</p>
                        </div>
                        <div className="stat-card">
                            <h3>1000+</h3>
                            <p>Core Internships</p>
                        </div>
                        <div className="stat-card">
                            <h3>95%</h3>
                            <p>Placement Rate</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quote / Highlight Section */}
            <section className="quote-section">
                <div className="container">
                    <div className="quote-icon">"</div>
                    <div className="quote-text">
                        Dream is not that which you see while sleeping, it is something that does not let you sleep.
                    </div>
                    <div className="quote-author">Dr. A.P.J. Abdul Kalam</div>
                </div>
            </section>

            {/* Programs Section */}
            <section className="section section-gray" id="programs">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Opportunities</span>
                        <h2 className="section-title">Engineering Programs</h2>
                        <p>Explore specialized tracks designed to give you hands-on experience in cutting-edge technologies.</p>
                    </div>

                    <div className="programs-grid">
                        <div className="program-card">
                            <div className="program-icon">⚙️</div>
                            <h3>Core Engineering Internships</h3>
                            <p>Apply your theoretical knowledge in real-world industrial projects and manufacturing environments.</p>
                            <Link to="/signup" className="program-link">Apply Now →</Link>
                        </div>
                        <div className="program-card">
                            <div className="program-icon">💻</div>
                            <h3>Software & IT Training</h3>
                            <p>Master the latest frameworks, cloud technologies, and software development lifecycles.</p>
                            <Link to="/signup" className="program-link">Enroll Now →</Link>
                        </div>
                        <div className="program-card">
                            <div className="program-icon">🔬</div>
                            <h3>R&D Fellowship</h3>
                            <p>Join our exclusive fellowship focusing on research, innovation, and technological advancement.</p>
                            <Link to="/signup" className="program-link">Learn More →</Link>
                        </div>
                        <div className="program-card">
                            <div className="program-icon">🤝</div>
                            <h3>Industry Mentorship</h3>
                            <p>Connect with seasoned engineers and tech leaders for personalized career guidance.</p>
                            <Link to="/signup" className="program-link">Get Mentored →</Link>
                        </div>
                        <div className="program-card">
                            <div className="program-icon">🎯</div>
                            <h3>Career Counseling</h3>
                            <p>Discover your optimal engineering path with professional assessments and strategic planning.</p>
                            <Link to="/signup" className="program-link">Start Journey →</Link>
                        </div>
                        <div className="program-card">
                            <div className="program-icon">📜</div>
                            <h3>Technical Certifications</h3>
                            <p>Earn industry-recognized certificates to validate your skills and boost your career prospects.</p>
                            <Link to="/signup" className="program-link">View Certificates →</Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
