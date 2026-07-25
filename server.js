require("dotenv").config();

const express = require("express");
const cors = require("cors");
const http = require("http");

const { initializeSocket } = require("./socket");

const emergencyRoutes = require("./routes/emergency.routes");
const locationRoutes = require("./routes/location.routes");

const app = express();

/*
==========================
Middlewares
==========================
*/

app.use(cors());
app.use(express.json());

app.use("/api/emergency", emergencyRoutes);
app.use("/api/location", locationRoutes);

/*
==========================
Health Check
==========================
*/

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Blind Stick Server Running"
  });
});

/*
==========================
Create HTTP Server
==========================
*/

const server = http.createServer(app);

/*
==========================
Initialize Socket.IO
==========================
*/

initializeSocket(server);

/*
==========================
Start Server
==========================
*/

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log("--------------------------------");
  console.log("Blind Stick Server Started");
  console.log(`Running on Port : ${PORT}`);
  console.log("--------------------------------");
});