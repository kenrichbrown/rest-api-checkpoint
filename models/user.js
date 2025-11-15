// models/User.js
import mongoose from "mongoose";

// Define the schema for our User
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // name must be provided
  },
  email: {
    type: String,
    required: true,
    unique: true, // no duplicate emails
  },
  age: {
    type: Number,
  },
});

// Export the User model so it can be used elsewhere
const User = mongoose.model("User", userSchema);
export default User;
