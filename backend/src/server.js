require("dotenv").config();

const mongoose = require("mongoose");
const Task = require("../models/Task");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("../config/swagger");
const errorHandler = require("./middleware/errorHandler");
const validate = require("./middleware/validationMiddleware");
const helmet = require("helmet");
const morgan = require("morgan");
const {
  signupValidation,
  loginValidation,
} = require("./validators/authValidator");
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const {
  loginLimiter,
} = require("./middleware/rateLimiter");
const app = express();
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim());

app.use(morgan("dev"));
app.use(helmet());
app.use(express.json());
app.use(cors({ origin: allowedOrigins }));

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
  },
});

io.use((socket, next) => {
  const token = socket.handshake.auth?.token;
  if (!token) {
    return next(new Error("Authentication required"));
  }

  try {
    socket.data.user = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch {
    return next(new Error("Invalid or expired token"));
  }
});

const emitAllTasks = async () => {
  const allTasks = await Task.find();

  return allTasks.map((task) => ({
    ...task.toObject(),
    id: task._id.toString(),
  }));
};

/**
 * @swagger
 * /api/v1/auth/signup:
 *   post:
 *     summary: Register a new user
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 example: Shruti Garg
 *               email:
 *                 type: string
 *                 example: shruti@example.com
 *               password:
 *                 type: string
 *                 example: password123
 *     responses:
 *       200:
 *         description: User registered successfully
 *       400:
 *         description: User already exists
 *       500:
 *         description: Internal server error
 */


app.post(
  "/api/v1/auth/signup",
  signupValidation,
  validate,
  async (req, res) => {

    try {

      const {
        name,
        email,
        password,
        rememberMe
      } = req.body;

      const existingUser =
        await User.findOne({ email });

      if (existingUser) {
        return res.status(400).json({
          message: "User already exists"
        });
      }

      const hashedPassword =
        await bcrypt.hash(password, 10);

      const user =
        await User.create({
          name,
          email,
          password: hashedPassword
        });

      const token =
        jwt.sign(
          {
            userId: user._id
          },
          process.env.JWT_SECRET,
          {
            expiresIn: rememberMe ? "30d" : "7d"
          }
        );

      res.json({
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email
        }
      });

    } catch (err) {

      console.error(err);

      res.status(500).json({
        message: "Server Error"
      });

    }

  }
);

/**
 * @swagger
 * /api/v1/auth/login:
 *   post:
 *     summary: Login a user
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: shruti@example.com
 *               password:
 *                 type: string
 *                 example: password123
 *     responses:
 *       200:
 *         description: Login successful
 *       400:
 *         description: Invalid credentials
 */

app.post(
  "/api/v1/auth/login",
  loginLimiter,
  loginValidation,
  validate,
  async (req, res) => {

    try {

      const {
        email,
        password,
        rememberMe
      } = req.body;

      const user =
        await User.findOne({ email });

      if (!user) {

        return res.status(400).json({
          message: "Invalid credentials"
        });

      }

      const isMatch =
        await bcrypt.compare(
          password,
          user.password
        );

      if (!isMatch) {

        return res.status(400).json({
          message: "Invalid credentials"
        });

      }

      const token =
        jwt.sign(
          {
            userId: user._id
          },
          process.env.JWT_SECRET,
          {
            expiresIn: rememberMe ? "30d" : "7d"
          }
        );

      res.json({
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email
        }
      });

    } catch (err) {

      console.error(err);

      res.status(500).json({
        message: "Server Error"
      });

    }

  }
);


io.on("connection", async (socket) => {
  console.log("User connected");

  try {
    const tasks = await emitAllTasks();

    socket.emit(
      "sync:tasks",
      tasks
    );
  } catch (err) {
    console.error("Initial Load Error:", err);
  }

  // CREATE TASK
  socket.on("task:create", async (taskData) => {
    try {
      await Task.create(taskData);

      const tasks = await emitAllTasks();

      io.emit(
        "sync:tasks",
        tasks
      );

    } catch (err) {
      console.error("Create Task Error:", err);
    }
  });

  // MOVE TASK
  socket.on(
    "task:move",
    async ({ taskId, newStatus }) => {
      try {

        await Task.findByIdAndUpdate(
          taskId,
          {
            status: newStatus,
          }
        );

        const tasks = await emitAllTasks();

        io.emit(
          "sync:tasks",
          tasks
        );

      } catch (err) {
        console.error("Move Task Error:", err);
      }
    }
  );

  // DELETE TASK
  socket.on(
    "task:delete",
    async (taskId) => {
      try {

        await Task.findByIdAndDelete(
          taskId
        );

        const tasks = await emitAllTasks();

        io.emit(
          "sync:tasks",
          tasks
        );

      } catch (err) {
        console.error("Delete Task Error:", err);
      }
    }
  );

  // UPDATE TASK
  socket.on(
    "task:update",
    async ({ id, data }) => {
      try {

        await Task.findByIdAndUpdate(
          id,
          data
        );

        const tasks = await emitAllTasks();

        io.emit(
          "sync:tasks",
          tasks
        );

      } catch (err) {
        console.error("Update Task Error:", err);
      }
    }
  );

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });

  console.log("Socket events registered");
});

const PORT = process.env.PORT || 5000;
app.use(errorHandler);

const startServer = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is required");
  }
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is required");
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB Connected");
  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer().catch((err) => {
  console.error("Backend startup failed:", err);
  process.exit(1);
});
