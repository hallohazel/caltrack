const express = require('express');
const router = express.Router();
const controller = require('../controllers/food.controller');

// Rute API Food
router.get('/', controller.getAll);        // GET foods → ambil semua data
router.post('/', controller.create);       // POST foods → tambah data
router.get('/total', controller.totalCalories); // GET foods/total → total kalori

module.exports = router;