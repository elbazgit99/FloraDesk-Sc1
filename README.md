# FloraDesk

FloraDesk is a web application designed to help nursery businesses manage their plant inventory and access weather information to support better plant-care decisions.

It brings inventory management and weather information together in one simple, responsive interface.

## Features

- **Plant Management (CRUD):** Add, view, edit, and delete plant records.
- **Inventory Dashboard:** Display key performance indicators (KPIs) and inventory statistics.
- **Low-Stock Alerts:** Identify plants that need restocking.
- **Search and Filtering:** Find and organize plants by relevant criteria.
- **Moroccan Cities:** Search and select cities using their English, French, and Arabic names.
- **Weather Dashboard:** Display current temperature, wind speed, and precipitation.
- **Three-Day Forecast:** View upcoming weather conditions.
- **Plant-Care Recommendations:** Get simple care advice based on weather conditions.
- **Page Navigation:** Switch between the home and weather pages.

## Technologies

- HTML5
- Tailwind CSS
- JavaScript (ES6+)
- Axios
- Vite
- Browser Storage localStorage and sessionStorage

## APIs & Data Sources

- **Moroccan Cities Dataset:** A local JSON dataset containing Moroccan cities and their names in Arabic, English, and French.
- **plants.json:** A local JSON dataset containing plant information used by the application.
- **Open-Meteo Geocoding API:** Retrieves geographical coordinates for selected cities.
- **Open-Meteo Weather Forecast API:** Provides current weather conditions and daily forecasts.

## Browser Storage

- **localStorage:** Stores application data persistently, such as plant records.
- **sessionStorage:** Preserves the current page during browser refreshes within the same tab.

## Project Structure

```text
FloraDesk/
├── API/
│   ├── citiesApi.js
│   ├── geoApi.js
│   ├── weatherApi.js
│   └── plantsApi.js
├── assets/
├── fonts/
├── server/
│   └── cities.json
│   └── cities.json
├── UI/
│   ├── home.js
│   └── plants.js
├── src/
│   ├── input.css
│   └── output.css
├── storage/
│   ├── local.js
│   └── session.js
├── index.html
└── index.js
```

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone url
   ```

2. Navigate to the project directory:

   ```bash
   cd FloraDesk
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```
4. Start the tailwind:

   ```bash
   npm run css
   ```

5. Open the local URL provided by Vite in your browser.

## Project Goal

FloraDesk aims to simplify nursery management by combining plant inventory management, stock monitoring, and weather information in one application.

---

*FloraDesk — Smarter nursery management, one plant at a time.*