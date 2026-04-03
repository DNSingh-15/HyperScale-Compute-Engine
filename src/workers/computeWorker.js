const { parentPort, threadId } = require('worker_threads');

function heavyComputation(n) {
  let result = 0;

  for (let i = 0; i < 1e9; i++) {
    result += (i % n);
  }

  return result;
}

parentPort.on('message', (data) => {
  console.log(`🧵 Thread ${threadId} processing`);

  try {
    const result = heavyComputation(data);
    parentPort.postMessage(result);
  } catch (err) {
    parentPort.postMessage({ error: err.message });
  }
});