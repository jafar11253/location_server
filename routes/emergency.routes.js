const express = require("express");

const {
  emergencyAlert,
} = require("../controllers/emergency.controller");

const router = express.Router();

/*
POST
/api/emergency
*/

router.post("/", emergencyAlert);

module.exports = router;