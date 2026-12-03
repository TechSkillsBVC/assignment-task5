# Volunteam

Volunteam is a React Native app for finding volunteer events. Users can sign
in, view event locations on a map, and keep their session between app launches.
The project uses Expo and a local JSON Server API for development.

## Main features

- Email and password sign-in
- Saved login sessions using AsyncStorage
- Volunteer event markers displayed on a map
- Logout that clears the saved user and access token
- ImgBB service support for event image uploads

## Built with

- React Native
- Expo SDK 47
- TypeScript
- React Navigation
- Axios
- JSON Server and json-server-auth
- React Native Maps

## Requirements

Install the following before starting:

- Node.js
- Yarn
- Android Studio with an Android emulator, or Expo Go on a mobile device
- Git

This project uses Expo SDK 47. If a newer Expo Go version reports that the SDK
is unsupported, use the compatible version or development environment provided
for the course.

## Installation

Clone the repository and install its existing dependencies:

```powershell
git clone https://github.com/your-github-username/assignment-task5.git
cd assignment-task5
yarn install
```

Avoid upgrading all packages during setup because the app was built and tested
with the versions in `package.json` and `yarn.lock`.

## Set up the local API

The fake API reads its data from `db.json`. Update `baseURL` in
`src/services/api.ts` so the app can reach the computer running JSON Server.

### Android Studio emulator

Use Android's special host-computer address:

```ts
baseURL: 'http://10.0.2.2:3333',
```

Start the API from the project folder:

```powershell
npx json-server --watch db.json --port 3333 --host 0.0.0.0 -m ./node_modules/json-server-auth
```

Inside the emulator, opening `http://10.0.2.2:3333/users` in Chrome is a quick
way to confirm that the connection works.

### Physical mobile device

Connect the phone and computer to the same Wi-Fi network. Find the computer's
IPv4 address with `ipconfig`, then use it in both the app and server command.
For example:

```ts
baseURL: 'http://192.168.1.50:3333',
```

```powershell
npx json-server --watch db.json --port 3333 --host 192.168.1.50 -m ./node_modules/json-server-auth
```

Replace `192.168.1.50` with the computer's actual IPv4 address.

## Start the app

Keep JSON Server running and open a second terminal:

```powershell
yarn start
```

Scan the QR code with Expo Go, or press `a` in the Expo terminal to open the
app in a running Android emulator. The emulator can also be launched directly:

```powershell
yarn android
```

## Image upload configuration

Image uploads use the ImgBB API. Create an account at
[imgbb.com](https://imgbb.com/), get an API key, and provide it when starting
Expo.

PowerShell:

```powershell
$env:IMGBB_API_KEY="your-api-key"
yarn start
```

macOS or Linux:

```bash
IMGBB_API_KEY="your-api-key" yarn start
```

Do not commit API keys or `.env` files. For an EAS build, store the key as an
EAS secret instead of placing it in the source code.

## Project structure

```text
assignment-task5/
├── assets/                 Expo icons and splash images
├── src/
│   ├── components/         Reusable interface components
│   ├── constants/          Shared map settings
│   ├── context/            Authentication state
│   ├── images/             Images used inside the app
│   ├── pages/              Login and events map screens
│   ├── routes/             Navigation setup
│   ├── services/           API, caching, and image upload services
│   ├── types/              TypeScript data types
│   └── utils/              Shared helper functions
├── App.tsx                 Application entry component
├── app.config.ts           Expo configuration
└── db.json                 Local API data
```

## Useful commands

```powershell
yarn start          # Start Expo
yarn android        # Open the app in an Android emulator
yarn web            # Start the web version
yarn tsc --noEmit   # Check the TypeScript code
```

## Troubleshooting

### The app cannot reach JSON Server

- Confirm that JSON Server is still running on port `3333`.
- Use `10.0.2.2` from an Android Studio emulator, not `localhost`.
- For a physical phone, confirm both devices are on the same Wi-Fi network.
- Check that Windows Firewall is not blocking the connection.

### The app does not open in the emulator

- Start the virtual device from Android Studio's Device Manager.
- Try **Cold Boot Now** if the emulator remains on a black screen.
- Wait for the Android home screen before pressing `a` in the Expo terminal.

### Changes are not appearing

Press `r` in the Expo terminal to reload the application. If needed, stop Expo
and restart it with a cleared cache:

```powershell
npx expo start --clear
```
