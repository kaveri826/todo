const mongoose = require("mongoose");

const conn = async (req,res) => {
    await mongoose.connect("mongodb+srv://kaverikavya953_db_user:123456kaveri@cluster0.y50qpci.mongodb.net/").then(() => {
        console.log("MongoDB connected");
    }).catch((err) => {
        console.log(err);
        res.status(400).json({message: "Error connecting to MongoDB"});
    });
}
conn();