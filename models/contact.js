import mongoose from "mongoose";

const contactList = new mongoose.Schema({
  lastName: String,
  firstName: String,
  email: String,
  age: Number,
  createdAt: {
    type: Date,
    default: Date.now(),
  },
  updatedAt: {
    type: Date,
    default: Date.now(),
  },
});

const model = mongoose.model("contactList", contactList);
export default model;
