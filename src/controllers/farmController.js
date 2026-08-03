const Farm = require("../models/Farm");

exports.addFarm = async (req, res) => {

    try {

        const {
            farmName,
            farmArea,
            village,
            city,
            district,
            state,
            latitude,
            longitude,
            soilType,
            crop
        } = req.body;

        if (
            !farmName ||
            !farmArea ||
            !village ||
            !city ||
            !district ||
            !state
        ) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields"
            });
        }

        const farm = await Farm.create({

            user: req.user.id,

            farmName,
            farmArea,

            village,
            city,
            district,
            state,

            latitude,
            longitude,

            soilType,
            crop

        });

        res.status(201).json({

            success: true,
            message: "Farm Added Successfully",

            data: farm

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


exports.getMyFarms = async (req, res) => {
    try {

        const farms = await Farm.find({
            user: req.user.id
        });

        res.status(200).json({
            success: true,
            count: farms.length,
            data: farms
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};



exports.updateFarm = async (req, res) => {
    try {

        const farm = await Farm.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!farm) {
            return res.status(404).json({
                success: false,
                message: "Farm not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Farm Updated Successfully",
            data: farm
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};





exports.deleteFarm = async (req, res) => {
    try {

        const farm = await Farm.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!farm) {
            return res.status(404).json({
                success: false,
                message: "Farm not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Farm Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};