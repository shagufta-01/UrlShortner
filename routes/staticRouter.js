
const express = require("express");
const router = express.Router();

const URL = require("../models/url.js");

router.get("/", async (req, res) => {
    try {
        const allUrls = await URL.find({});

        return res.render("home", {
            allUrls: allUrls
        });

    } catch (error) {
        console.log("Error fetching URLs:", error);
        return res.status(500).send("Server Error");
    }
});

module.exports = router;
