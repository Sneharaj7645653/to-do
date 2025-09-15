const mongoose = require('mongoose');

const conn = async () => {
  try {
    await mongoose.connect("mongodb+srv://sneha24bcs10295_db_user:oAp43nuWaxwuUXre@cluster0.ty6dvyz.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB connected!");
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
};

module.exports = conn;