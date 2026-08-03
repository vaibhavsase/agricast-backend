const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
    try {

        const {
            fullName,
            phone,
            password,
            farmArea,
            city
        } = req.body;

        // Validation
        if (!fullName || !phone || !password || !farmArea || !city) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        // Check existing user
        const existingUser = await User.findOne({ phone });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Phone number already registered"
            });
        }

        // Hash Password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Save User
        const user = await User.create({
            fullName,
            phone,
            password: hashedPassword,
            farmArea,
            city
        });

        res.status(201).json({
            success: true,
            message: "User Registered Successfully",
            data: {
                id: user._id,
                fullName: user.fullName,
                phone: user.phone,
                farmArea: user.farmArea,
                city: user.city,
                createdAt: user.createdAt
            }
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }
};

exports.login = async (req, res) => {
    try {

        const { phone, password } = req.body;

        if (!phone || !password) {
            return res.status(400).json({
                success: false,
                message: "Phone and Password are required"
            });
        }

        // User शोधा
        const user = await User.findOne({ phone });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid Phone or Password"
            });
        }

        // Password तपासा
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid Phone or Password"
            });
        }

        // JWT Token तयार करा
        const token = jwt.sign(
            {
                id: user._id,
                phone: user.phone
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        // Password response मधून काढून टाका
        const userData = user.toObject();
        delete userData.password;

        res.status(200).json({
            success: true,
            message: "Login Successful",
            token,
            data: userData
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};



exports.getProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user.id).select("-password");

        res.status(200).json({
            success: true,
            data: user
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};