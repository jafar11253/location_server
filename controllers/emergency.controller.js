const { getIO } = require("../socket");

const emergencyAlert = async (req, res) => {
  try {
    const {
      deviceId,
      event,
      frontDistance,
      leftDistance,
      rightDistance,
      nearestDistance,
      waterValue,
      waterDetected,
    } = req.body;

    if (!deviceId) {
      return res.status(400).json({
        success: false,
        message: "Device ID is required",
      });
    }

    console.log("\n==============================");
    console.log("🚨 Emergency Request Received");
    console.log("==============================");

    console.log("Device ID        :", deviceId);
    console.log("Event            :", event);
    console.log("Front Distance   :", frontDistance, "cm");
    console.log("Left Distance    :", leftDistance, "cm");
    console.log("Right Distance   :", rightDistance, "cm");
    console.log("Nearest Distance :", nearestDistance, "cm");
    console.log("Water Value      :", waterValue);
    console.log("Water Detected   :", waterDetected);

    console.log("==============================\n");

    const io = getIO();

    io.emit("SOS_REQUEST", {
      deviceId,
      event,
      frontDistance,
      leftDistance,
      rightDistance,
      nearestDistance,
      waterValue,
      waterDetected,
      timestamp: new Date().toISOString(),
    });

    return res.status(200).json({
      success: true,
      message: "Emergency signal sent successfully.",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  emergencyAlert,
};