const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/database");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api", studentRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});