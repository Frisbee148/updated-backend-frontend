const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const { ApiResponse, ApiError } = require("./utils");




// Load environment variables
dotenv.config();

const app = express();

// CORS configuration for trading platform
const corsOptions = {
  origin: process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : true, // Allow all origins for development
  credentials: true,
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Import routes
const authRoutes = require("./routes/auth");
const fundRoutes = require("./routes/fund");
const upgradeRoutes = require("./routes/upgrade");
const depositFundRoutes = require('./routes/depositFund');
const withdrawalRoutes = require('./routes/withdrawal');

// Use routes
app.use("/api/auth", authRoutes);
app.use("/api/fund", fundRoutes);
app.use("/api/upgrade", upgradeRoutes);
app.use('/api/deposit-fund', depositFundRoutes);
app.use('/api/withdrawal', withdrawalRoutes);

// Health check route
app.get("/", (req, res) => {
  res.status(200).json(new ApiResponse(200, null, "MERN Backend API is running!"));
});

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB Atlas successfully");
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
  });

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  
  // Handle ApiError instances
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      success: err.success,
      message: err.message,
      errors: err.errors,
      ...(process.env.NODE_ENV === "development" && { stack: err.stack })
    });
  }

  // Handle other errors
  const statusCode = err.statusCode || 500;
  const message = err.message || "Something went wrong!";
  
  res.status(statusCode).json({
    success: false,
    message: statusCode === 500 ? "Internal server error" : message,
    ...(process.env.NODE_ENV === "development" && { error: err.message, stack: err.stack })
  });
});

// 404 handler
app.use("*", (req, res) => {
  const error = new ApiError(404, "Route not found");
  res.status(error.statusCode).json({
    success: error.success,
    message: error.message
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
