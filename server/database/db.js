import mongoose from "mongoose";
import dns from "node:dns/promises";

const connectDB = async () => {
  dns.setServers(["1.1.1.1", "1.0.0.1", "8.8.8.8"]);

  try {
    await mongoose.connect(process.env.DATA_BASE);
    console.log("DB connect Successfully");
  } catch (error) {
    console.log("Error while connecting DB", error);
  }
};

export default connectDB;