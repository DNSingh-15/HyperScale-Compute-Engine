# ⚡ HyperScale Compute Engine (HSCE)

## 🚀 Overview

HSCE is a high-performance Node.js backend that demonstrates **production-grade scaling** using:

* **Cluster** → Multi-core process scaling
* **Worker Threads** → Parallel CPU execution
* **Worker Pool** → Efficient task scheduling

---

## 🧠 Architecture Flow

```
Client Request
     ↓
Cluster Worker (Process)
     ↓
Worker Thread Pool
     ↓
CPU Execution (Parallel)
     ↓
Response
```

---

## 🏗️ Architecture Summary

* **Cluster Layer** → Distributes load across CPU cores
* **Worker Pool** → Manages thread lifecycle & queue
* **Worker Threads** → Executes CPU-heavy tasks

---

## 📁 Key Files & Responsibilities

| File                          | Responsibility                       |
| ----------------------------- | ------------------------------------ |
| `server.js`                   | Cluster manager (multi-core scaling) |
| `src/app.js`                  | Express app bootstrap                |
| `routes/compute.routes.js`    | API layer                            |
| `services/compute.service.js` | Business logic                       |
| `workers/workerPool.js`       | Thread pool & task queue             |
| `workers/computeWorker.js`    | CPU execution                        |

---

## 🔄 Request Lifecycle

1. Request hits a **cluster worker**
2. Routed to **service layer**
3. Task added to **worker pool queue**
4. Assigned to **available worker thread**
5. Computation executed in parallel
6. Result returned without blocking event loop

---

## ⚡ Why This Design

| Challenge                | Solution               |
| ------------------------ | ---------------------- |
| Single-thread limitation | Cluster                |
| CPU blocking             | Worker Threads         |
| Thread overhead          | Worker Pool            |
| High concurrency         | Process + Thread model |

---

## 🚀 Run Locally

```bash
npm install
npm run dev
```

---

## 🔗 API

```
http://localhost:3000/compute?num=5
```

---

## 📊 Sample Response

```json
{
  "pid": 4298,
  "input": 5,
  "result": 2000000000
}
```

---

## 🧠 Key Learnings

* Event Loop vs Threads
* Process vs Thread scaling
* CPU-bound vs I/O-bound workloads
* Parallel execution in Node.js


