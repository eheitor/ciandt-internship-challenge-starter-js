const dotenv = require("dotenv");
dotenv.config();

function required(name, fallback) {
  const value = process.env[name] ?? fallback;
  if (!value) throw new Error(`Missing env var: ${name}`);
  return value;
}

const env = { port: Number(required("PORT", "3000")) };
module.exports = { env };