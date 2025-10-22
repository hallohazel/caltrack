const express = require('express');
const app = express();
const PORT = 8000;

// Middleware untuk membaca body JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Route utama
app.use('/foods', require('./routes/food.route'));

// Jalankan server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});