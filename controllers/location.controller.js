const axios = require("axios");
const sendEmergencyEmail = require("../utils/sendEmail");
const sendTelegram = require("../utils/sendTelegram");

const receiveLocation = async (req, res) => {
  try {
    const { deviceId, latitude, longitude } = req.body;

    console.log("\n==============================");
    console.log("📍 LOCATION RECEIVED");
    console.log("==============================");

    console.log("Device :", deviceId);
    console.log("Latitude :", latitude);
    console.log("Longitude :", longitude);

    // ===============================
    // Reverse Geocoding
    // ===============================

    const response = await axios.get(
      "https://nominatim.openstreetmap.org/reverse",
      {
        params: {
          format: "jsonv2",
          lat: latitude,
          lon: longitude,
          "accept-language": "en",
        },
        headers: {
          "User-Agent": "BlindStickEmergencyApp/1.0",
          "Accept-Language": "en",
        },
      },
    );

    const address = response.data.address;

    const fullAddress = response.data.display_name;

    const googleMapsUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;

    console.log("\n========== ADDRESS ==========");

    console.log(
      "Landmark :",
      address.amenity ||
        address.building ||
        address.tourism ||
        address.attraction ||
        address.university ||
        address.school ||
        address.hospital ||
        "N/A",
    );

    console.log(
      "Area :",
      address.suburb ||
        address.neighbourhood ||
        address.residential ||
        address.quarter ||
        address.city_block ||
        address.road ||
        address.pedestrian ||
        address.hamlet ||
        address.village ||
        address.town ||
        address.municipality ||
        "N/A",
    );

    console.log(
      "Upazila :",
      address.subdistrict || address.city_district || address.county || "N/A",
    );

    console.log(
      "District :",
      address.state_district || address.district || "N/A",
    );

    console.log("Division :", address.state || address.region || "N/A");

    console.log("Country :", address.country || "N/A");

    console.log(
      "\nGoogle Maps :",
      `https://maps.google.com/?q=${latitude},${longitude}`,
    );

    console.log("==============================\n");

    await sendEmergencyEmail({
      deviceId,
      latitude,
      longitude,
      address: fullAddress,
      googleMapsUrl,
    });

    await sendTelegram({
    deviceId,
    latitude,
    longitude,
    address: fullAddress,
    googleMapsUrl,
    });

    return res.status(200).json({
      success: true,
      address: response.data.display_name,
    });
  } catch (error) {
    console.log(error.response?.data || error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to get address",
    });
  }
};

module.exports = {
  receiveLocation,
};
