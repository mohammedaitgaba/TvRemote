# TV Remote Controller

A modern, feature-rich TV remote control app built with React Native and TypeScript. Control your smart TV from your Android device with a beautiful, intuitive interface.

![TV Remote App](https://via.placeholder.com/300x600/0A0A0A/FFFFFF?text=TV+Remote+App)

## Features

### 🎮 Remote Control
- **Directional Pad**: Navigate menus with ease
- **Volume & Channel Controls**: Dedicated buttons for quick access
- **Media Controls**: Play, pause, stop, rewind, fast-forward
- **Number Pad**: Direct channel entry
- **App Shortcuts**: Quick launch Netflix, YouTube, Prime Video, Disney+, and more
- **Color Buttons**: Red, Green, Yellow, Blue buttons for interactive TV features

### 📺 TV Discovery
- **Auto Discovery**: Automatically finds TVs on your WiFi network
- **Multiple Protocols**: Supports Samsung, LG, Roku, Android TV, and more
- **Manual Addition**: Add TVs by IP address
- **Device Management**: Save and manage multiple TVs

### 🎨 Modern UI
- **Dark Theme**: Easy on the eyes with a sleek dark interface
- **Haptic Feedback**: Feel every button press
- **Smooth Animations**: Polished transitions and interactions
- **Responsive Layout**: Works on various screen sizes

### 📱 Supported TV Brands
- Samsung Smart TV (Tizen)
- LG Smart TV (webOS)
- Sony Android TV
- Roku TV
- Android TV / Google TV
- TCL Roku TV
- Hisense VIDAA
- Philips Android TV
- Panasonic Smart TV
- Vizio SmartCast
- Sharp Smart TV
- Toshiba Fire TV

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- Java Development Kit (JDK 17)
- Android Studio
- Android SDK

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd TVRemoteController
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start Metro bundler**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Run on Android**
   ```bash
   npm run android
   # or
   yarn android
   ```

### Building Release APK

```bash
cd android
./gradlew assembleRelease
```

The APK will be located at `android/app/build/outputs/apk/release/app-release.apk`

## Usage

### Connecting to Your TV

1. **Ensure your phone and TV are on the same WiFi network**

2. **Open the app** - It will automatically scan for TVs

3. **Select your TV** from the discovered devices list

4. **Pair if required** - Some TVs require pairing confirmation

5. **Start controlling!**

### Manual Connection

If your TV isn't discovered automatically:

1. Tap the connection status card
2. Tap "Add Device Manually"
3. Enter your TV's IP address
4. Select the TV brand/type
5. Save and connect

### App Shortcuts

Quick launch popular streaming apps:
- **Netflix**: Red button with movie icon
- **YouTube**: Red play button
- **Prime Video**: Blue shopping bag
- **Disney+**: Blue castle icon

## Architecture

```
src/
├── components/          # Reusable UI components
│   ├── RemoteButton.tsx
│   ├── DirectionalPad.tsx
│   ├── VolumeControl.tsx
│   ├── AppShortcuts.tsx
│   ├── Numpad.tsx
│   ├── MediaControls.tsx
│   └── ConnectionStatus.tsx
├── screens/             # Screen components
│   ├── RemoteScreen.tsx
│   ├── DevicesScreen.tsx
│   └── SettingsScreen.tsx
├── services/            # Business logic
│   ├── TVDiscovery.ts   # Network discovery
│   ├── TVController.ts  # TV control protocols
│   └── Storage.ts       # Local storage
├── context/             # React Context
│   └── AppContext.tsx   # Global state management
├── types/               # TypeScript types
│   └── index.ts
└── utils/               # Utility functions
```

## TV Control Protocols

### Samsung Smart TV
- Uses WebSocket connection on port 8001/8002
- Requires pairing for newer models
- Supports Tizen OS

### LG webOS
- WebSocket connection
- Requires client key for authentication
- Supports webOS 3.0+

### Roku
- HTTP REST API on port 8060
- ECP (External Control Protocol)
- No authentication required

### Android TV
- ADB over network or vendor-specific protocols
- Google Cast protocol support
- Supports most Android TV devices

## Troubleshooting

### TV Not Found
- Ensure phone and TV are on the same WiFi network
- Check if TV has remote control enabled in settings
- Try manual IP entry
- Restart your TV and router

### Connection Failed
- Check TV's IP address hasn't changed
- Verify TV supports network remote control
- Some TVs require enabling "Remote Control" or "Mobile App" in settings

### Commands Not Working
- Ensure TV is properly paired
- Try reconnecting to the TV
- Check if TV firmware is up to date

## Permissions

The app requires the following permissions:
- **Internet**: Connect to TVs over network
- **Network State**: Check WiFi connection
- **WiFi State**: Get network information
- **Vibration**: Haptic feedback
- **Wake Lock**: Keep connection alive

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Acknowledgments

- React Native community
- TV control protocol documentation from various manufacturers
- Icon library: MaterialCommunityIcons
