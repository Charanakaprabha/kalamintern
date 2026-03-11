const express = require('express');
const router = express.Router();
const db = require('../data/db');
const { authenticate, authorize } = require('../middleware/auth');

// STATS
router.get('/dashboard', authenticate, authorize(['admin']), async (req, res) => {
    try {
        const data = await db.readDb();

        const students = data.users.filter(u => u.role === 'student');
        const employers = data.users.filter(u => u.role === 'employer');
        const pendingEmployers = employers.filter(e => e.status === 'pending');

        const activeInternships = data.internships.filter(i => i.status === 'active');

        res.json({
            success: true,
            data: {
                totalStudents: students.length,
                totalEmployers: employers.length,
                pendingEmployers: pendingEmployers.length,
                totalInternships: data.internships.length,
                activeInternships: activeInternships.length,
                totalApplications: data.applications.length,
                certificatesIssued: data.certificates.filter(c => c.status === 'issued').length,
                pendingCertificates: data.certificates.filter(c => c.status === 'pending').length,
                totalTrainings: data.trainings.length,
                totalFellowships: data.fellowships.length
            }
        });
    } catch (error) {
        console.error('Admin Dashboard error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// PENDING EMPLOYERS
router.get('/pending-employers', authenticate, authorize(['admin']), async (req, res) => {
    try {
        const data = await db.readDb();
        const pending = data.users.filter(u => u.role === 'employer' && u.status === 'pending');

        res.json({ success: true, data: pending });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// APPROVE EMPLOYER
router.post('/approve-employer', authenticate, authorize(['admin']), async (req, res) => {
    try {
        const { employerId } = req.body;
        const data = await db.readDb();

        const employerIndex = data.users.findIndex(u => u._id === employerId && u.role === 'employer');
        if (employerIndex === -1) {
            return res.status(404).json({ success: false, message: 'Employer not found' });
        }

        data.users[employerIndex].status = 'approved';
        await db.writeDb(data);

        res.json({ success: true, message: 'Employer approved successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
