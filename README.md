

Markdown
# 🌤️ Oscar Weather Pro - Weather Dashboard

## 📸 Preview
<div align="center">
  <img src="./screenshot/Screenshot 2026-03-23 at 5.02.55 PM.png" alt="Oscar's Weather Pro" width="600px" />
</div>


**Oscar Weather Pro** is a modern, minimalist weather web application designed for real-time weather visualization. Built with **React** and **Vite**, it features a premium "Glassmorphism" interface with advanced visual effects and a fully responsive layout.

---

## ✨ Key Features

* **Real-Time Visualization:** Accurate weather data fetched via the OpenWeatherMap API.
* **Featured Cities:** Instant access to current conditions for Toronto, Montreal, and Calgary.
* **Global Search:** Find the weather for any city in the world instantly with built-in error handling.
* **Premium UI Design:** Dark mode interface featuring backdrop-blur effects, dynamic gradients, and smooth transitions.
* **Fully Responsive:** Optimized experience across mobile, tablet, and desktop devices.

## 🛠️ Tech Stack

* **React 18** (Vite)
* **Tailwind CSS v4** - Modern utility-first styling.
* **Axios** - Efficient API fetch management.
* **Framer Motion** - Fluid entry animations and interactive hover effects.
* **Lucide React** - High-quality, minimalist vector icons.

## 🚀 Getting Started

Follow these steps to run the project locally:

### 1. Clone the repository
```bash
git clone [https://github.com/your-username/weather-app-pro.git](https://github.com/your-username/weather-app-pro.git)
cd weather-app-pro
2. Install dependencies
Bash
npm install
3. Configure Environment Variables
Create a file named .env in the root directory and add your API Key:

Fragmento de código
VITE_WEATHER_API_KEY=your_api_key_here
(Note: You can get a free key at OpenWeatherMap)

4. Start the development server
Bash
npm run dev
📂 Project Structure
Plaintext
├── src/
│   ├── components/
│   │   └── WeatherCard.jsx    # UI component for weather data
│   ├── App.jsx               # Main logic and API orchestration
│   ├── main.jsx              # React entry point
│   └── index.css             # Tailwind v4 configuration & global styles
├── .env.example              # Template for environment variables
├── tailwind.config.js        # Design system configuration
└── README.md                 # Project documentation
