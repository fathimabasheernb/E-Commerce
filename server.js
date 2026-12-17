const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
require("dotenv").config();
const app = express();
app.use(cors());
app.use(express.json());
mongoose
    .connect("mongodb+srv://fathimabasheer017_db_user:vFbdPnGt8MFyRPpb@ecom.yuk6zfy.mongodb.net/")
    .then(() => {
        console.log("MongoDB connected Successfully!");
    })
    .catch((error) => {
        console.log("MongoDB connection Error:", error.message);
    });
app.get("/", (req, res) => {
    res.send("E-Commerce Backend Server is Running!");
});
app.get("/api/test", (req, res) => {
    res.json({
        message: "E-Commerce Backend is Working Successfully!"
    });
});
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log("\n🚀 E-Commerce Backend Started Successfully!");
    console.log(`🌐 Local URL: http://localhost:${PORT}`);
    console.log(`📡 API Test: http://localhost:${PORT}/api/test`);
    console.log(`👤 User API: http://localhost:${PORT}/api/users`);
    console.log(`📝 Register API: http://localhost:${PORT}/api/users/register`);
    console.log(`🔑 Login API: http://localhost:${PORT}/api/users/login`);
    console.log("--------------------------------------");
});