const axios = require("axios");

const sendTelegram = async ({
  deviceId,
  latitude,
  longitude,
  address,
  googleMapsUrl,
}) => {
  try {
    const message = `
🚨 *Blind Stick Emergency*

📌 Device: ${deviceId}

📍 Address:
${address}

🌎 Latitude: ${latitude}
🌎 Longitude: ${longitude}

🗺 Google Maps:
${googleMapsUrl}
`;

    await axios.post(
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        chat_id: process.env.TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: "Markdown",
      }
    );

    console.log("✅ Telegram Message Sent");
  } catch (err) {
    console.log("Telegram Error");
    console.log(err.response?.data || err.message);
  }
};

module.exports = sendTelegram;