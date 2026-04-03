const os = require('os');
const WorkerPool = require('../workers/workerPool');

const pool = new WorkerPool(os.cpus().length);

const processTask = async (num) => {
  return await pool.runTask(num);
};

module.exports = { processTask };