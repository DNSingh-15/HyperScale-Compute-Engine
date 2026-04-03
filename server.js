const cluster = require('cluster');
const os = require('os');

const cpuCount = os.cpus().length;

if (cluster.isPrimary) {
  console.log('======================================');
  console.log(`🚀 MASTER STARTED`);
  console.log(`🧠 PID        : ${process.pid}`);
  console.log(`⚙️ CPU CORES  : ${cpuCount}`);
  console.log('======================================\n');

  // 🔥 Fork workers
  for (let i = 0; i < cpuCount; i++) {
    const worker = cluster.fork();
    console.log(`👷 Forked Worker → PID: ${worker.process.pid}`);
  }

  // 🔥 Worker online event
  cluster.on('online', (worker) => {
    console.log(`✅ Worker ONLINE → PID: ${worker.process.pid}`);
  });

  // 🔥 Worker ready (listening)
  cluster.on('listening', (worker, address) => {
    console.log(
      `📡 Worker READY → PID: ${worker.process.pid} | Port: ${address.port}`
    );
  });

  // 🔥 Worker exit handling (auto-restart)
  cluster.on('exit', (worker, code, signal) => {
    console.log('\n======================================');
    console.log(`❌ Worker DIED`);
    console.log(`🧠 PID     : ${worker.process.pid}`);
    console.log(`⚠️ Code    : ${code}`);
    console.log(`⚠️ Signal  : ${signal}`);
    console.log('♻️ Restarting new worker...');
    console.log('======================================\n');

    const newWorker = cluster.fork();
    console.log(`👷 New Worker Forked → PID: ${newWorker.process.pid}`);
  });

  // 🔥 Graceful shutdown (MASTER)
  process.on('SIGINT', () => {
    console.log('\n🛑 SIGINT received. Shutting down cluster...');
    for (const id in cluster.workers) {
      cluster.workers[id].process.kill();
    }
    process.exit(0);
  });

  process.on('SIGTERM', () => {
    console.log('\n🛑 SIGTERM received. Shutting down cluster...');
    for (const id in cluster.workers) {
      cluster.workers[id].process.kill();
    }
    process.exit(0);
  });

} else {
  console.log(`🔥 Worker STARTED → PID: ${process.pid}`);
  require('./src/app');
}