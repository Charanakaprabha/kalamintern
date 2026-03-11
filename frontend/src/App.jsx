import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

// Public Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';

// Protected Pages (Dashboards)
import StudentDashboard from './pages/student/Dashboard';
import StudentInternships from './pages/student/Internships';
import EmployerDashboard from './pages/employer/Dashboard';
import EmployerInternships from './pages/employer/Internships';
import AdminDashboard from './pages/admin/Dashboard';
import AdminManage from './pages/admin/Manage';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <main className="main-content" style={{ minHeight: 'calc(100vh - 150px)' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/student/internship" element={<StudentInternships />} />

            <Route path="/employer/dashboard" element={<EmployerDashboard />} />
            <Route path="/employer/internships" element={<EmployerInternships />} />

            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/manage" element={<AdminManage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
