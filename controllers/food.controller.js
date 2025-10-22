const { Food } = require('../models');
module.exports = {
    // Mengambil semua data makanan
    async getAll(req, res) {
        try {
            const foods = await Food.findAll();
            res.json({
                message: "All foods retrieved successfully",
                data: foods
            });
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    },

    // Tambah makanan baru
    async create(req, res) {
        try {
            const { name, weight, calories, protein, fat, carbs } = req.body;

            // Validasi sederhana
            if (!name || !weight || !calories)
                return res.status(400).json({ message: "Please fill name, weight, and calories!" });

            const newFood = await Food.create({ name, weight, calories, protein, fat, carbs });
            res.status(201).json({
                message: "Food added successfully!",
                data: newFood
            });
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    },

    // Hitung total kalori semua makanan
    async totalCalories(req, res) {
        try {
            const foods = await Food.findAll();
            const totalCalories = foods.reduce((sum, food) => sum + (food.calories || 0), 0);

            res.json({
                message: "Total calories calculated successfully",
                totalCalories
            });
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    }
};
