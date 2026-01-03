# Assignment 8 - React Native Navigation

A production-quality React Native application demonstrating Bottom Tab Navigation and Drawer Navigation using React Navigation.

## Features

- **Bottom Tab Navigation**: Primary navigation with four tabs (Home, Profile, Settings, About)
- **Drawer Navigation**: Secondary navigation wrapping the Bottom Tab Navigator
- Clean, maintainable code structure
- Follows React Navigation best practices

## Project Structure

```
├── App.js                    # Main app entry point
├── navigation/
│   ├── DrawerNavigator.js   # Drawer navigation wrapper
│   └── BottomTabNavigator.js # Bottom tab navigation
└── screens/
    ├── HomeScreen.js
    ├── ProfileScreen.js
    ├── SettingsScreen.js
    └── AboutScreen.js
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- For iOS: macOS with Xcode installed
- For Android: Android Studio with Android SDK configured
- For testing: Expo Go app on your mobile device (iOS/Android)

## Installation & Running

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Start the Development Server

```bash
npm start
```

This will start the Expo development server and open a QR code in your terminal.

### Step 3: Run on Your Device/Emulator

**Option A: Using Expo Go (Recommended for Quick Testing)**
1. Install Expo Go app on your phone:
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
2. Scan the QR code with:
   - **iOS**: Camera app
   - **Android**: Expo Go app

**Option B: Run on iOS Simulator (macOS only)**
```bash
npm run ios
```

**Option C: Run on Android Emulator**
```bash
npm run android
```
(Make sure Android emulator is running first)

**Option D: Run in Web Browser**
```bash
npm run web
```

## Available Scripts

- `npm start` - Start Expo development server
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android emulator
- `npm run web` - Run in web browser

## Navigation Structure

- **DrawerNavigator**: Wraps the entire app navigation
- **BottomTabNavigator**: Contains four main screens accessible via bottom tabs
- Each screen displays a clear heading/title

## Technologies

- React Native
- React Navigation (@react-navigation/native, @react-navigation/bottom-tabs, @react-navigation/drawer)
- React Native Gesture Handler
- React Native Reanimated

