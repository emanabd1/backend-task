const express = require('express');
const app = express();
const pageRoutes = require('./routes/pageRoutes');

// Middleware to handle JSON input
app.use(express.json());

// Use the routes
app.use('/', pageRoutes);

// Bonus: Handle unknown routes (404)
app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});