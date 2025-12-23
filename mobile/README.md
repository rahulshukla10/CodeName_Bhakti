# Bhakti Hub Mobile App

React Native mobile application built with Expo SDK 50+.

## Features

- 📱 iOS and Android support
- 🧭 GPS/Geolocation for finding nearby mandirs
- 🎥 Short video playback
- 🔔 Push notifications
- 🌍 Multi-language support (8 languages)
- 🔐 OTP-based authentication

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
Create `.env` file:
```
EXPO_PUBLIC_API_URL=http://localhost:5000/api
```

3. Run the app:
```bash
npm start
```

## Project Structure

```
mobile/
├── app/                  # Expo Router screens
│   ├── (auth)/          # Authentication flow
│   └── (tabs)/          # Main app tabs
├── stores/              # Zustand state management
├── services/            # API services
├── i18n/                # Internationalization
└── assets/              # Images and fonts
```

## Development

- Start development server: `npm start`
- Run on iOS: `npm run ios`
- Run on Android: `npm run android`
- Run on Web: `npm run web`

