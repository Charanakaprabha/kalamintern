const fs = require('fs').promises;
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');

const defaultData = {
    users: [], // { _id, name, email, password, role (student, employer, admin), status (for employer: pending/approved), createdAt }
    internships: [], // { _id, title, description, company, employerId, status (active/closed), createdAt }
    trainings: [], // { _id, title, description, createdAt }
    fellowships: [], // { _id, title, description, createdAt }
    applications: [], // { _id, studentId, internshipId, status (pending/shortlisted/rejected), createdAt }
    certificates: [] // { _id, studentId, trainingId, status (pending/issued), createdAt }
};

const initDb = async () => {
    try {
        await fs.access(dbPath);
    } catch (e) {
        // File does not exist, create it
        await fs.writeFile(dbPath, JSON.stringify(defaultData, null, 2));
        console.log('Initialized new db.json');
    }
};

const readDb = async () => {
    try {
        const data = await fs.readFile(dbPath, 'utf-8');
        return JSON.parse(data);
    } catch (e) {
        console.error('Error reading DB', e);
        return defaultData;
    }
};

const writeDb = async (data) => {
    try {
        await fs.writeFile(dbPath, JSON.stringify(data, null, 2));
    } catch (e) {
        console.error('Error writing DB', e);
    }
};

module.exports = {
    initDb,
    readDb,
    writeDb
};
