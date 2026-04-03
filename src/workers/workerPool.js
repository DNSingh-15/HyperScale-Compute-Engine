const { Worker } = require('worker_threads');
const path = require('path');
const os = require('os');

class WorkerPool {
  constructor(size = os.cpus().length) {
    this.size = size;
    this.workers = [];
    this.queue = [];
    this.maxQueueSize = 100; // 🔥 backpressure

    for (let i = 0; i < size; i++) {
      this.createWorker();
    }
  }

  createWorker() {
    const worker = new Worker(
      path.resolve(__dirname, 'computeWorker.js')
    );

    worker.busy = false;

    worker.on('message', (result) => {
      worker.busy = false;
      worker.resolve(result);
      this.processQueue();
    });

    worker.on('error', (err) => {
      console.error(`❌ Worker crashed:`, err);
      this.replaceWorker(worker);
    });

    worker.on('exit', (code) => {
      if (code !== 0) {
        console.log(`♻️ Worker exited. Replacing...`);
        this.replaceWorker(worker);
      }
    });

    this.workers.push(worker);
  }

  replaceWorker(worker) {
    this.workers = this.workers.filter(w => w !== worker);
    this.createWorker();
  }

  runTask(data) {
    return new Promise((resolve, reject) => {

      // 🔥 Backpressure protection
      if (this.queue.length > this.maxQueueSize) {
        return reject(new Error('Server overloaded'));
      }

      const task = {
        data,
        resolve,
        reject,
        timeout: setTimeout(() => {
          reject(new Error('Task timeout'));
        }, 5000) // 🔥 timeout
      };

      this.queue.push(task);
      this.processQueue();
    });
  }

  processQueue() {
    const worker = this.workers.find(w => !w.busy);
    if (!worker || this.queue.length === 0) return;

    const task = this.queue.shift();

    worker.busy = true;

    worker.resolve = (result) => {
      clearTimeout(task.timeout);
      task.resolve(result);
    };

    worker.postMessage(task.data);
  }
}

module.exports = WorkerPool;