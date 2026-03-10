const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();
const version = require("./app/utils/version.json");
const connectDB = require("./app/config/connectionConfig.js");
const path = require("path");
const fs = require("fs");
const helmet = require("helmet");
 
 

const authRoute = require("./app/routes/authRoute.js");
const bookingRoute = require("./app/routes/bookingRoutes.js");
const studentRoute = require("./app/routes/studentRoutes.js");
const lessionRoute = require("./app/routes/lessonRoutes.js");
const sessionRoute = require("./app/routes/sessionRoutes.js");
const llmRoute = require("./app/routes/llmRoutes.js")
 
 
 
 

connectDB();

const dotenv = require("dotenv");

const app = express();
const PORT = process.env.PORT || 6000;

const vrsn = version.vrsnNo;

app.use(express.json({ limit: "400mb" }));
app.use(express.urlencoded({ limit: "400mb", extended: true }));
app.use(helmet());

app.use("/upload", (req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept"
  );
  next();
});

 

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "OPTIONS", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

app.options("*", cors());

app.get("/", (req, res) => {
  res.status(200).json(`${version} `);
});


app.use("/api", authRoute);
app.use("/api", bookingRoute);
app.use("/api", studentRoute);
app.use("/api", lessionRoute);
app.use("/api", sessionRoute);
app.use("/api", llmRoute);
 
 

module.exports = app;
if (require.main === module) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
     
  });
}
