const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Basic Route
app.get('/api', (req, res) => {
    res.json({ message: 'Vidyarthi Academy API is running' });
});

// Import Routes
const authRoutes = require('./routes/auth');
const studentRoutes = require('./routes/student');
const employerRoutes = require('./routes/employer');
const adminRoutes = require('./routes/admin');

app.use('/api/auth', authRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/employer', employerRoutes);
app.use('/api/admin', adminRoutes);

// Database initialization
const db = require('./data/db');
db.initDb().then(() => {
    app.listen(PORT, () => {
        console.log(`Backend Server running on http://localhost:${PORT}`);
    });
}).catch(err => {
    console.error('Failed to initialize database', err);
});
