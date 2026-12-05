const mongoose = require("mongoose");

async function connectToMongoDB(url) {
  await mongoose.connect(url);
  console.log("MongoDB Atlas connected successfully");
}

module.exports = {
  connectToMongoDB,
};