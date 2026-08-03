const express = require("express");

const router = express.Router();

const { verifyToken } = require("../middleware/authMiddleware");

const {
    getDashboard
} = require("../controllers/dashboardController");

router.get(
    "/:farmId",
    verifyToken,
    getDashboard
);

module.exports = router;