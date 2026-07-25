import mongoose from "mongoose";

/**
 * Connect to MongoDB.
 * This function uses the MongoDB connection string
 * stored inside the MONGO_URI environment variable.
 */
const connectDB = async () => {
  try {
    // Connect the application to MongoDB.
    const connection = await mongoose.connect(process.env.MONGO_URI);

    // Display the MongoDB server when connection is successful.
    console.log(`MongoDB connected: ${connection.connection.host}`);
  } catch (error) {
    // Display the connection error.
    console.error(`MongoDB connection error: ${error.message}`);

    // Stop the server if MongoDB cannot connect.
    process.exit(1);
  }
};

export default connectDB;
