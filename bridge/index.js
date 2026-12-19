const express = require("express")
const fs = require("fs/promises");
const path = require("path")
const { execFile } = require('child_process');
const { promisify } = require('util');

const execFileAsync = promisify(execFile);
const app = new express
const PORT = 3000
const MAX_REQUESTS = 100

app.use(express.json({ limit: "50mb" }));

// Creating the server
const server = app.listen(PORT, "localhost", MAX_REQUESTS, (error) => {
  if (error) {
    console.error("Failed to start the server.")
  }
  console.log(`Listeing to port ${PORT}`)
})

// Checking if server is already on
server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use.`);
  } else {
    console.error("Failed to start the server:", error.message);
  }
  process.exit(1);
});
