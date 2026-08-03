const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const morgan = require("morgan");
const connectDB = require("./src/config/database");
const dashboardRoutes = require("./src/routes/dashboardRoutes");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

const routes = require("./src/routes");
const errorHandler = require("./src/middleware/errorHandler");

app.use("/api", routes);
app.use(errorHandler);
app.use("/api/dashboard", dashboardRoutes);

const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});