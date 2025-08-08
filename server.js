// server.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.post('/api/v1/hackrx/run', (req, res) => {
    console.log("Webhook payload:", req.body);
    res.status(200).send("Webhook received!");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});