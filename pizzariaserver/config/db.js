const mongoose = require("mongoose");

function connectDB() {

    mongoose.connect("mongodb://127.0.0.1:27017/PIZZARIADB")

    .then(() => {

        console.log("MongoDB Connected");

    })

    .catch((error) => {

        console.log(error);

    });

}

module.exports = connectDB;