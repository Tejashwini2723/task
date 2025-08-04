
const express = require('express');
const router = express.Router();

router.post('/order', (req, res) => {
    // simulate order storage
    res.json({ message: "Order received", order: req.body });
});

module.exports = router;
