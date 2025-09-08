// // weather.js
// const axios = require("axios");

// /**
//  * Get real-time weather data from wttr.in (no API key needed)
//  * @param {string} city
//  * @returns {Promise<object>}
//  */
// async function getWeather(city) {
//   const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;
//   try {
//     const { data } = await axios.get(url, { timeout: 10000 });

//     const cc = data.current_condition[0];
//     const resolvedCity = data.nearest_area?.[0]?.areaName?.[0]?.value || city;
//     const country = data.nearest_area?.[0]?.country?.[0]?.value;

//     return {
//       cityQuery: city,
//       resolvedCity,
//       country,
//       description: cc.weatherDesc[0].value,
//       temperatureC: Number(cc.temp_C),
//       feelsLikeC: Number(cc.FeelsLikeC),
//       humidityPct: Number(cc.humidity),
//       windKmph: Number(cc.windspeedKmph),
//       fetchedAt: new Date().toISOString(),
//       source: "wttr.in",
//     };
//   } catch (err) {
//     if (axios.isAxiosError(err)) {
//       throw new Error(`Weather API failed: ${err.message}`);
//     }
//     throw new Error("Weather tool failed");
//   }
// }

// module.exports = { getWeather };

// ollama-test.js


// import ollama from "ollama";

// async function main() {
//   try {
//     const response = await ollama.chat({
//       model: "gemma:2b",  // The model you pulled
//       messages: [
//         { role: "user", content: "Give me a short weather-related joke" }
//       ],
//     });

//     console.log("Gemma says:", response.message.content);
//   } catch (error) {
//     console.error("Error:", error);
//   }
// }

// main();


// weather.js
import fetch from "node-fetch"; // Node 18+ has global fetch; if not, install node-fetch
import ollama from "ollama";

// Get city from CLI arguments, default to "Delhi"
const city = process.argv[2] || "Delhi";

async function getWeather(cityName) {
  try {
    const response = await fetch(`https://wttr.in/${cityName}?format=j1`);
    const data = await response.json();
    return data.current_condition[0]; // Get current weather info
  } catch (error) {
    console.error("Error fetching weather:", error);
    return null;
  }
}

async function main() {
  try {
    const weather = await getWeather(city);

    if (!weather) {
      console.log("Could not get weather info.");
      return;
    }

    const messageContent = `
    Tell me a short weather-related message for ${city}.
    Current temperature: ${weather.temp_C}°C
    Weather description: ${weather.weatherDesc[0].value}
    `;

    const response = await ollama.chat({
      model: "gemma:2b",
      messages: [{ role: "user", content: messageContent }],
    });

    console.log("Gemma says:", response.message.content);
  } catch (error) {
    console.error("Error:", error);
  }
}

main();
