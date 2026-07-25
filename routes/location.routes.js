const express = require("express");

const {
  receiveLocation,
} = require("../controllers/location.controller");

const router = express.Router();

/*
POST
/api/location
*/

router.post("/", receiveLocation);

module.exports = router;