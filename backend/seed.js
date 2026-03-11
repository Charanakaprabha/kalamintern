const fs = require('fs').promises;
const path = require('path');
const bcrypt = require('bcryptjs');

const dbPath = path.join(__dirname, 'data', 'db.json');

const seedAdmin = async () => {
    try {
        const data = await fs.readFile(dbPath, 'utf-8');
        const db = JSON.parse(data);

        // Check if admin already exists
        const adminExists = db.users.find(u => u.email === 'admin@vidyarthi.com');
        if (adminExists) {
            console.log('Admin already exists.');
            return;
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('admin123', salt);

        const adminUser = {
            _id: 'admin_1',
            name: 'System Admin',
            email: 'admin@vidyarthi.com',
            password: hashedPassword,
            role: 'admin',
            status: 'active',
            createdAt: new Date().toISOString()
        };

        db.users.push(adminUser);
        await fs.writeFile(dbPath, JSON.stringify(db, null, 2));
        console.log('✅ Admin user created! (admin@vidyarthi.com / admin123)');
    } catch (e) {
        console.error('Failed to seed admin:', e);
    }
};

seedAdmin();
