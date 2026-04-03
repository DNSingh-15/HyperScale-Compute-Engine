const express = require('express');
const router = express.Router();

const { processTask } = require('../services/compute.service');

// http://localhost:3000/compute?num=5
router.get('/', async (req, res) => {
  try {
    const num = Number(req.query.num);

    // 🔥 Validation
    if (!num || num <= 0) {
      return res.status(400).json({
        error: 'Invalid input. Provide positive number.'
      });
    }

    const result = await processTask(num);

    res.json({
      pid: process.pid,
      input: num,
      result
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

module.exports = router;