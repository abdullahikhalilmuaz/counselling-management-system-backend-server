const mongoose = require("mongoose");

module.exports = async function connectDB() {
  try {
    await mongoose.connect(
      "mongodb+srv://abdullahikhalilmuaz_db_user:Ul23Pe0C3r9s1CVk@peer.1she4tf.mongodb.net/",
    );
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  }
};
