const User = require('../models/User');
const jwt = require('jsonwebtoken');

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ token, message: `${user.role} login successfully`, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const registerManager = async (req, res) => {
    try {
        const { name, email, password, teaching } = req.body;
        const manager = new User({ name, email, password, role: 'manager', teaching });
        await manager.save();
        res.status(201).json({ message: 'manager registered successfully', manager });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const insertFirstAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const adminExists = await User.findOne({ role: 'admin' });
        if (adminExists) {
            adminExists.password = process.env.ADMIN_PASSWORD ;
            await adminExists.save();
            console.log('Admin password updated');
            return;
        }
        const admin = new User({
            name: process.env.ADMIN_NAME,
            email: process.env.ADMIN_EMAIL,
            password: process.en.ADMIN_PASSWORD
        });
        await admin.save();
        console.log('First admin inserted successfully');
    } catch (error) {
        console.error('Error inserting first admin:', error);
    } finally {
        console.log("Admin created successfull.");
        mongoose.connection.close();
    }
};

module.exports = {
    login,
    registerManager,
    insertFirstAdmin
};
