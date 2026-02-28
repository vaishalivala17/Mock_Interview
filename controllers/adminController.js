const User = require('../models/User');

const getManagers = async (req, res) => {
    try {
        const Manager = await User.find({ role: 'manager', isDeleted: false });
        res.json(Manager);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateManager = async (req, res) => {
    try {
        const { name, email, sallary } = req.body;
        const Manager = await User.findByIdAndUpdate(req.params.id, { name, email,sallary}, { new: true });
        res.json(Manager);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteManager = async (req, res) => {
    try {
        await User.findByIdAndUpdate(req.params.id, { isDeleted: true });
        res.json({ message: 'Manager deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};



module.exports = {
    getManagers,
    updateManager,
    deleteManager,
};
