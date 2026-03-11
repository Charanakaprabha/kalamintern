const express = require('express');
const router = express.Router();
const db = require('../data/db');
const { authenticate, authorize } = require('../middleware/auth');

// STATS
router.get('/dashboard', authenticate, authorize(['employer']), async (req, res) => {
    try {
        const data = await db.readDb();
        const employerId = req.user.id;

        const myInternships = data.internships.filter(i => i.employerId === employerId);
        const myInternshipIds = myInternships.map(i => i._id);

        const myApplications = data.applications.filter(a => myInternshipIds.includes(a.internshipId));

        // Populate student + internship info for recent applications
        const recentApps = myApplications.slice(-5).map(app => {
            const student = data.users.find(u => u._id === app.studentId);
            const internship = data.internships.find(i => i._id === app.internshipId);
            return {
                ...app,
                student: student ? { name: student.name } : null,
                internship: internship ? { title: internship.title } : null
            };
        });

        res.json({
            success: true,
            data: {
                stats: {
                    totalInternships: myInternships.length,
                    activeInternships: myInternships.filter(i => i.status === 'active').length,
                    totalApplications: myApplications.length,
                    shortlisted: myApplications.filter(a => a.status === 'shortlisted').length
                },
                recentApplications: recentApps
            }
        });
    } catch (error) {
        console.error('Employer Dashboard error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// POST INTERNSHIP
router.post('/internship', authenticate, authorize(['employer']), async (req, res) => {
    try {
        const { title, description } = req.body;
        const employerId = req.user.id;

        const data = await db.readDb();
        const me = data.users.find(u => u._id === employerId);

        // Must be approved employer to post
        if (me.status !== 'approved') {
            return res.status(403).json({ success: false, message: 'Your employer account is pending approval.' });
        }

        const newInternship = {
            _id: Date.now().toString(),
            title,
            description,
            employerId,
            company: me.companyName,
            status: 'active',
            createdAt: new Date().toISOString()
        };

        data.internships.push(newInternship);
        await db.writeDb(data);

        res.json({ success: true, message: 'Internship posted successfully', internship: newInternship });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
