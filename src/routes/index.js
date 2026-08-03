const express = require("express");
const router = express.Router();
const farmRoutes = require("./farmRoutes");
const weatherRoutes = require("./weatherRoutes");
const authRoutes = require("./authRoutes");
router.use("/farm", farmRoutes);
router.use("/weather", weatherRoutes);
// Health Route
router.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "AgriCast AI Backend is Running 🚀",
        data: null
    });
});

// Auth Routes
router.use("/auth", authRoutes);

module.exports = router;