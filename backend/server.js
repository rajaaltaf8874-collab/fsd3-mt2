const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const itemRoutes = require("./routes/item.routes");
const dashboardRoutes = require("./routes/dashboard.routes");

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Campus Lost and Found Portal API is running");
});

// API Routes
app.use("/api/items", itemRoutes);
app.use("/api/dashboard", dashboardRoutes);

// Start server after database connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
