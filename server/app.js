const express = require("express");
const app = express();
const cors = require("cors");
const userRouter = require("./routers/userRouter");
const taskRouter = require("./routers/taskRouter");
app.use(cors());
app.use(express.json());

app.use("/api/users", userRouter);
app.use("/api/tasks", taskRouter);

module.exports = app;
