const mongoose = require("mongoose");

// Define the User schema
const UserSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true, 
  },
  password: {
    type: String,
    required: true,
  },
}, { collection: 'user' }); 

module.exports = mongoose.model("User", UserSchema);
