import express from "express";
import "dotenv/config";
import "./server.js";

const app = express();

app.get("/", (req, res) => {
  res.status(200).send("Hello from Acquisitions!");
});

export default app;
