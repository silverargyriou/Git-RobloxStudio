const express = require("express")
const fs = require("fs/promises");
const { execFile } = require('child_process');
const { promisify } = require('util');

const runScript = promisify(execFile);
const app = express()
const PORT = 3000
const MAX_REQUESTS = 100

app.use(express.json({ limit: "50mb" }));

async function transferOwnership(action) {
  try {
    const { stdout } = await runScript('bash', ['./exec.sh', action]);

    console.log(stdout);
  } catch (error) {
    console.error("Script failed:", error.message);
  }
}

app.get("/hello_world", (request, response) => {
  response.json({
    answer: "Hello World!"
  })
})

app.post("/get_code", (request, response) => {
  const { source, action, filename } = request.body || {}

  if (typeof action !== "string") {
    return response.status(400).json({
      ok: false,
      error: "Missing source string"
    })
  }

  fs.writeFile(filename + ".luau", source)

  response.json({
    ok: true
  })
})

app.listen(PORT, "0.0.0.0", MAX_REQUESTS, (error) => {
  if (error) {
    console.error("Failed to start the server.")
  }
  console.log(`Listeing to port ${PORT}`)
})
