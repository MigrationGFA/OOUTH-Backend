const fs = require("node:fs");
const path = require("node:path");

const server = path.join(__dirname, "..", "dist", "server.js");

if (!fs.existsSync(server)) {
  console.error("The API build is missing. Run npm run build before starting.");
  process.exit(1);
}

require(server);
