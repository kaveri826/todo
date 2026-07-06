const mongoose = require("mongoose");

const conn = async () => {
    try {
        console.log(process.env.MONGO_URI);
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");
    } catch (err) {
        console.error("MongoDB Connection Error:");
        console.error(err);
        process.exit(1);
    }
};

module.exports = conn;