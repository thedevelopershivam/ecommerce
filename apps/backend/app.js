const express = require("express");
const morgan = require("morgan");
const path = require("path");
const cors = require("cors");
const bodyParser = require("body-parser");
const adminRoutes = require("./routes/admin");
const userRoutes = require("./routes/user");
const authRoutes = require("./routes/auth");
const { authMiddleware } = require("./middlewares/auth/authMiddleware");
const languageCheck = require("./middlewares/languageCheckMiddleware");

const {
  userRoleMiddleware,
} = require("./middlewares/auth/roleCheckMiddleware");

// model
const AppError = require("./utils/appError");
const globalErrorController = require("./controllers/error/errorController");

const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middlewares
app.use(cors());

// For displaying images
app.use("/files", express.static(path.join(__dirname, "/assets")));

app.use(
  "/api/admin",
  languageCheck,
  authMiddleware,
  userRoleMiddleware("admin", "super_admin"),
  adminRoutes
);
app.use("/api/user", languageCheck, userRoutes);
app.use("/api/auth", authRoutes);

// Logger
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// Error handling middleware
app.use((err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";

  res.status(err.statusCode || 500).json({
    status: err.status,
    message: err.message,
    error: err.errors,
  });
});

// // Handle unknown routes
app.all("*", (req, res, next) => {
  return res.status(404).json({
    status: "fail",
    message: `Can't find ${req.originalUrl} on this server`,
  });
});

// Global error handling
app.use(globalErrorController);
module.exports = app;
