# 🌤️ React Weather Dashboard

A responsive weather dashboard built with **React**, **Vite** and **Material UI** that fetches and displays real-time weather information for cities worldwide using the OpenWeatherMap API.

## ✨ Features

* 🔍 Search weather by city name
* 🌡️ Displays current temperature
* 🤗 Displays "Feels Like" temperature
* 📈 Displays minimum and maximum temperatures
* 💧 Displays humidity
* ☁️ Displays weather description
* ⚠️ Handles invalid city names and network errors gracefully
* 🏙️ Loads Mumbai weather by default on startup

## 🛠️ Tech Stack

| Technology         | Purpose                 |
| ------------------ | ----------------------- |
| React (Vite)       | Frontend Framework      |
| Material UI (MUI)  | UI Components & Styling |
| OpenWeatherMap API | Real-Time Weather Data  |
| JavaScript (ES6+)  | Application Logic       |

## 🏗️ Architecture

```text
App
└── WeatherApp          (Parent Component - Owns State)
    ├── SearchBox       (User Input & API Requests)
    └── InfoBox         (Displays Weather Information)
```

### Concepts Used

* State Management with `useState`
* Props
* Lifting State Up
* Component Composition
* Controlled Forms
* Asynchronous API Calls (`async/await`)
* Error Handling (`try/catch`)
* Separation of Concerns using `helper.js`

## 📁 Project Structure

```text
src/
├── helper.js          # API helper functions
├── WeatherApp.jsx     # Parent component, stores weather state
├── SearchBox.jsx      # Search form and API requests
├── InfoBox.jsx        # Weather information display
├── App.jsx            # Root component
├── App.css
└── index.css
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/jeffrin-samuel/react-weather-dashboard.git
cd react-weather-dashboard
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create Environment Variables

Create a `.env` file in the project root:

```env
VITE_GEO_API_URL=your_geocoding_api_url
VITE_WEATHER_API_URL=your_weather_api_url
VITE_API_KEY=your_openweathermap_api_key
```

### 4. Start Development Server

```bash
npm run dev
```

## 📚 What I Learned

* React Component Architecture
* State Management using `useState`
* Lifting State Up
* Props & One-Way Data Flow
* Controlled Components & Forms
* API Integration using Fetch API
* Error Handling using `try/catch`
* Environment Variables in Vite
* Material UI Basics

## 👨‍💻 Author

**Jeffrin Samuel**

Built as a learning project while exploring React, Material UI, state management and API integration.
