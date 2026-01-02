const mongoose = require("mongoose")

const connect = async () => {
  try {
    console.log("Reading MONGO_URI from .env...")
   // console.log(process.env.MONGO_URI) // DEBUG LINE

    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is undefined. .env not loaded")
    }

    await mongoose.connect(process.env.MONGO_URI)
    console.log("MongoDB connected successfully")
  } catch (err) {
    console.error("MongoDB connection failed:", err.message)
    process.exit(1)
  }
}

module.exports = connect
