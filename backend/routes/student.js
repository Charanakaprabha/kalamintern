const express = require('express');
const router = express.Router();
const db = require('../data/db');
const { authenticate, authorize } = require('../middleware/auth');

// STATS
router.get('/dashboard', authenticate, authorize(['student']), async (req, res) => {
    try {
        const data = await db.readDb();
        const studentId = req.user.id;

        const myApplications = data.applications.filter(a => a.studentId === studentId);
        const myCertificates = data.certificates.filter(c => c.studentId === studentId);

        // Populate internship details for applications
        const populatedApplications = myApplications.map(app => {
            const internship = data.internships.find(i => i._id === app.internshipId);
            return {
                ...app,
                internship: internship ? { title: internship.title, company: internship.company } : null
            };
        });

        res.json({
            success: true,
            data: {
                stats: {
                    totalApplications: myApplications.length,
                    certificates: myCertificates.length,
                    trainingsEnrolled: 0 // Mock for now
                },
                applications: populatedApplications
            }
        });
    } catch (error) {
        console.error('Student Dashboard error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// GET INTERNSHIPS (to apply to)
router.get('/internships', authenticate, authorize(['student']), async (req, res) => {
    try {
        const data = await db.readDb();
        const activeInternships = data.internships.filter(i => i.status === 'active');

        // Return internships with employer names
        const populatedInternships = activeInternships.map(internship => {
            const employer = data.users.find(u => u._id === internship.employerId);
            return {
                ...internship,
                company: employer ? employer.companyName : internship.company
            };
        });

        res.json({ success: true, data: populatedInternships });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// APPLY TO INTERNSHIP
router.post('/apply', authenticate, authorize(['student']), async (req, res) => {
    try {
        const { internshipId } = req.body;
        const studentId = req.user.id;
        const data = await db.readDb();

        const newApp = {
            _id: Date.now().toString(),
            studentId,
            internshipId,
            status: 'pending',
            createdAt: new Date().toISOString()
        };

        data.applications.push(newApp);
        await db.writeDb(data);

        res.json({ success: true, message: 'Applied successfully', application: newApp });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
