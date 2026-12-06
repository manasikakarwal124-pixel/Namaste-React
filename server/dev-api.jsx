// Local stand-in for Vercel functions. Run:  node server/dev-api.js
// Reads RAZORPAY_* from the .env file in the project root.
const http = require("http");
const fs = require("fs");
const path = require("path");

try {
  const env = fs.readFileSync(path.join(__dirname, "..", ".env"), "utf8");
  env.split(/\r?\n/).forEach((line) => {
    const m = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !process.env[m[1]]) {
      process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  });
} catch {
  console.warn("No .env file found - payment will say 'not configured'.");
}

const routes = {
  "/api/create-order": require("../api/create-order.js"),
  "/api/verify-payment": require("../api/verify-payment.js"),
};

http
  .createServer((req, res) => {
    const handler = routes[req.url.split("?")[0]];

    if (!handler) {
      res.statusCode = 404;
      return res.end("Not found");
    }

    let raw = "";
    req.on("data", (chunk) => (raw += chunk));
    req.on("end", async () => {
      try {
        req.body = raw ? JSON.parse(raw) : {};
      } catch {
        req.body = {};
      }

      res.status = (code) => {
        res.statusCode = code;
        return res;
      };
      res.json = (obj) => {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(obj));
      };

      try {
        await handler(req, res);
      } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
      }
    });
  })
  .listen(3001, () => console.log("Local API running on http://localhost:3001"));