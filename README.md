# Weather Dashboard

A modern, responsive weather dashboard built with Next.js, React, and Tailwind CSS. Get real-time weather data and 5-day forecasts for any location worldwide.

![Weather Dashboard](https://img.shields.io/badge/Next.js-14.2.5-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-18.3.1-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5.4-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.7-38bdf8?style=flat-square&logo=tailwind-css)

## Features

- 🌡️ **Current Weather**: Real-time temperature, weather conditions, wind speed, and humidity
- 📅 **5-Day Forecast**: Daily high/low temperatures and weather conditions
- 🔍 **Location Search**: Search for any city worldwide with autocomplete
- 📍 **Geolocation**: Use your current location for instant weather data
- 🤖 **AI Chatbot**: Ask questions about weather, climate, and meteorology using OpenAI
- 🌡️↔️🌡️ **Temperature Toggle**: Switch between Celsius and Fahrenheit
- 🎨 **Modern UI**: Clean, beautiful design with smooth animations
- 📱 **Fully Responsive**: Optimized for mobile, tablet, and desktop
- 🌓 **Dark Mode**: Automatic dark mode support based on system preferences
- ⚡ **Free Weather API**: Uses Open-Meteo (no API key required for weather)

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Weather API**: Open-Meteo (free, no key required)
- **AI**: OpenAI GPT-3.5-turbo

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm
- OpenAI API key (for chatbot feature)

### Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd c:/SNIPPING/2025/MDC/FALL-2025/WEATHER
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**:
   - Copy `.env.example` to `.env`
   - Add your OpenAI API key to `.env`:
   ```bash
   OPENAI_API_KEY=your_openai_api_key_here
   ```
   - Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys)

4. **Run the development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Search for a Location
1. Type a city name in the search bar
2. Select from the autocomplete suggestions
3. View the weather data for that location

### Use Current Location
1. Click the "Use Current Location" button
2. Allow location access when prompted
3. View weather data for your current location

### Switch Temperature Units
1. Click the **°C** or **°F** button at the top
2. All temperatures will instantly convert

### Use the AI Chatbot
1. Click the chat icon in the bottom-right corner
2. Ask questions about weather, climate, or meteorology
3. Get instant AI-powered responses

## Project Structure

```
weather-dashboard/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── chat/
│   │   │       └── route.ts     # OpenAI chat API endpoint
│   │   ├── globals.css          # Global styles
│   │   ├── layout.tsx           # Root layout
│   │   └── page.tsx             # Main page component
│   ├── components/
│   │   ├── Chatbot.tsx          # AI chatbot component
│   │   ├── CurrentWeather.tsx   # Current weather display
│   │   ├── ForecastCard.tsx     # Individual forecast card
│   │   └── SearchBar.tsx        # Location search component
│   ├── types/
│   │   └── weather.ts           # TypeScript interfaces
│   └── utils/
│       ├── temperature.ts       # Temperature conversion
│       ├── weatherApi.ts        # Weather API integration
│       └── weatherCodes.ts      # Weather code mappings
├── .env                         # Environment variables (not in git)
├── .env.example                 # Example env file
├── package.json                 # Dependencies
├── tsconfig.json               # TypeScript config
├── tailwind.config.ts          # Tailwind config
└── next.config.mjs             # Next.js config
```

## API Information

### Weather API
This application uses the [Open-Meteo API](https://open-meteo.com/), which is:
- ✅ Free to use
- ✅ No API key required
- ✅ No rate limits for reasonable use
- ✅ Provides accurate weather data worldwide

### AI Chatbot
The chatbot uses [OpenAI's GPT-3.5-turbo](https://platform.openai.com/):
- 🔑 Requires API key (see setup instructions)
- 💬 Answers weather-related questions
- 🧠 Powered by advanced language models
- ⚡ Fast and accurate responses

## Building for Production

```bash
npm run build
npm start
```

## Customization

### Change Default Location
Edit `src/app/page.tsx` and modify the default coordinates in the `useEffect`:

```typescript
useEffect(() => {
  // Change these coordinates to your preferred default location
  fetchWeather(40.7128, -74.0060, 'New York');
}, []);
```

### Modify Color Scheme
Edit `tailwind.config.ts` to customize colors, or modify the gradient classes in components.

### Add More Weather Data
The Open-Meteo API provides additional data points. Check their [documentation](https://open-meteo.com/en/docs) and update `src/utils/weatherApi.ts` to include more parameters.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Weather data provided by [Open-Meteo](https://open-meteo.com/)
- Icons by [Lucide](https://lucide.dev/)
- Built with [Next.js](https://nextjs.org/)

## Contributing

Feel free to submit issues and enhancement requests!

---

Made with ❤️ using Next.js and React
