import axios from "axios";

const geocodingURL = "https://geocoding-api.open-meteo.com/v1/search"
const weatherURL = "https://api.open-meteo.com/v1/forecast"
const citiesURL = "https://api.open-meteo.com/v1/forecast";

export async function getWeatherData(latitude, longitude) {
  const params = {
  params: {
    latitude,
    longitude,
    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "wind_speed_10m",
      "apparent_temperature",
      "is_day",
      "precipitation"
    ].join(","),
    timezone: "auto",
    temperature_unit: "celsius",
    wind_speed_unit: "kmh"
  }
}
}