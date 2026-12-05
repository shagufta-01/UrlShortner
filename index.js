const express = require("express");
const app = express();
const URL = require("./models/url.js");
require("dotenv").config();
const path = require("path");
const urlRouter = require("./routes/url.js");
const { connectToMongoDB } = require("./connect");
const staticRouter = require("./routes/staticRouter.js");
app.use(express.json());
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use("/",staticRouter)
app.use("/url", urlRouter);
app.use(express.static("public"));
app.get("/test", async (req, res) => {
  const allUrls = await URL.find({});
  return res.render("home", { urls: allUrls });
});
connectToMongoDB(process.env.MONGO_URI)
  .then(() => {
    console.log("Database connection successful");

    app.listen(process.env.PORT, () => {
      console.log("Server started at port " + process.env.PORT);
    });
  })
  .catch((err) => {
    console.log("MongoDB connection failed:", err.message);
  });
