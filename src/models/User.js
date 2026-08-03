const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
{
    fullName: {
        type: String,
        required: true,
        trim: true
    },

    phone: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    password: {
        type: String,
        required: true
    },

    farmArea: {
        type: Number,
        required: true
    },

    city: {
        type: String,
        required: true
    },

    location: {
        latitude: Number,
        longitude: Number
    }

},
{
    timestamps: true
});

module.exports = mongoose.model("User", userSchema);