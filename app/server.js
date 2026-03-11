const express = require("express");
const mongoose = require("mongoose");
const client = require("prom-client");

const app = express();
const port = 3000;

mongoose.connect("mongodb://mongo:27017/devopsDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics();

const httpRequestCounter = new client.Counter({
  name: "http_requests_total",
  help: "Total HTTP Requests"
});

app.get("/", (req, res) => {
  httpRequestCounter.inc();
  res.send("DevOps Monitoring Dashboard Running 🚀");
});

app.get("/metrics", async (req, res) => {
  res.set("Content-Type", client.register.contentType);
  res.end(await client.register.metrics());
});

app.listen(port, () => {
  console.log(`App running on port ${port}`);
});