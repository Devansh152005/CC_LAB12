const express = require('express');
const app = express();

app.use(express.json());

let data = [{ id: 1, name: "Item1" }];

// GET
app.get('/items', (req, res) => {
    res.json(data);
});

// POST
app.post('/items', (req, res) => {
    data.push(req.body);
    res.send("Item added");
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});