const mongoose = require("mongoose");

async function connectDB() {

  try {

    await mongoose.connect(process.env.MONGODB_URI, {dbName : "mongo-playground"});

    console.log(
      "MongoDB connected"
    );

  } catch(error) {

    console.log(error.message);

    process.exit(1);

  }

}

module.exports = connectDB;