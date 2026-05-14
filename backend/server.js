const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());

// frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// routes
const expenseRoutes = require('./routes/expenses');

app.use('/api/expenses', expenseRoutes);

// index page
app.get('/', (req, res) => {
    res.sendFile(
        path.join(__dirname, '../frontend/index.html')
    );
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});