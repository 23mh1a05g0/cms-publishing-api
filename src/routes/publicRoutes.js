const express = require("express");

const router = express.Router();

const publicController = require("../controllers/publicController");


router.get("/posts", publicController.getPublishedPosts);

router.get("/search", publicController.searchPosts);


module.exports = router;