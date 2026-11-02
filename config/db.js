import mongoose from "mongoose";
import dns from "node:dns";

/**
 * Connect to MongoDB.
 */
const connectDB = async () => {
  try {
    // Use Cloudflare DNS during local development.
    if (process.env.NODE_ENV !== "production") {
      dns.setServers(["1.1.1.1", "1.0.0.1"]);
    }

    // Connect to MongoDB using the environment variable.
    const connection = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB connected: ${connection.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);

    process.exit(1);
  }
};

export default connectDB;
