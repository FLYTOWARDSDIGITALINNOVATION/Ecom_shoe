const dns = require("dns");
const mongoose = require("mongoose");

/**
 * Connects to MongoDB, falling back to public DNS servers if Node's
 * c-ares resolver defaults to loopback and rejects SRV lookups.
 */
async function connectDB(uri = process.env.MONGO_URI) {
  try {
    return await mongoose.connect(uri);
  } catch (err) {
    if (err?.syscall === "querySrv" && err?.code === "ECONNREFUSED") {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
      return await mongoose.connect(uri);
    }
    throw err;
  }
}

module.exports = connectDB;
