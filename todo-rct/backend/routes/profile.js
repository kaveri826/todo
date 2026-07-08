const router = require("express").Router();

// Get logged-in user's profile
router.get("/", (req, res) => {
    res.status(200).json({
        message: "User Profile",
    });
});

// Update profile
router.put("/", (req, res) => {
    res.status(200).json({
        message: "Profile Updated",
    });
});

module.exports = router;