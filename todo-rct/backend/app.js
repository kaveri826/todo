const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./conn/conn");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/todo", require("./routes/todo"));
app.use("/api/profile", require("./routes/profile"));

// Default Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to Todo API 🚀"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
