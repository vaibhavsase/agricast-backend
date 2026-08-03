const express = require("express");
const router = express.Router();

const {
    addFarm,
    getMyFarms,
    updateFarm,
    deleteFarm
} = require("../controllers/farmController");

const { verifyToken } = require("../middleware/authMiddleware");

// Add New Farm
router.post("/", verifyToken, addFarm);

// Get All Farms of Logged In User
router.get("/", verifyToken, getMyFarms);


router.put("/:id", verifyToken, updateFarm);


router.delete("/:id", verifyToken, deleteFarm);

module.exports = router;