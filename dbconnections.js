const mongoose = require("mongoose");

async function connectMongoDb() {
  mongoose
    .connect(
      "mongodb+srv://Vercel-Admin-nodejs-basic-project:gcOIKgb3y6i1GA9Q@nodejs-basic-project.ndazwyh.mongodb.net/?retryWrites=true&w=majority",
    )
    .then(() => console.log("mongoose db connected"))
    .catch((err) => console.log("connection failed" + err));
}
module.exports = connectMongoDb;
