const express = require('express');
const rateLimit = require('express-rate-limit');
const computeRoutes = require('./routes/compute.routes');

const app = express();

app.use(express.json());

// 🔥 Request Logging
app.use((req, res, next) => {
  console.log(`📥 ${req.method} ${req.url} - PID: ${process.pid}`);
  next();
});

// 🔥 Rate Limiting
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 100
});

app.use(limiter);

app.get('/', (req, res) => {
  res.json({
    message: 'HSCE Running 🚀',
    pid: process.pid
  });
});

app.use('/compute', computeRoutes);

app.listen(3000, () => {
  console.log(`🔥 Worker ${process.pid} running`);
});