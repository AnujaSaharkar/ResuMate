import mongoose from "mongoose";

export async function connectDB() {
  if (mongoose.connection.readyState >= 1) {
    return;
  }

  const primaryURI = process.env.MONGO_URI;

  if (primaryURI) {
    try {
      await mongoose.connect(primaryURI, {
        serverSelectionTimeoutMS: 3000,
      });
      console.log("MongoDB Atlas connected successfully");
      return;
    } catch (atlasErr) {
      console.warn("MongoDB Atlas connection failed, trying local MongoDB fallback...", atlasErr);
    }
  }

  // Fallback to local MongoDB instance
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/resumebuilder", {
      serverSelectionTimeoutMS: 3000,
    });
    console.log("Local MongoDB connected successfully");
  } catch (localErr) {
    console.error("Error connecting to local MongoDB:", localErr);
    throw new Error(
      "Database connection failed. Please ensure MongoDB is running locally or whitelist your IP address in MongoDB Atlas (0.0.0.0/0)."
    );
  }
}