# Volunteam App

Volunteam is a mobile app that connects volunteers with organizations and people who need a hand.

## Scope and goal

The goal of Volunteam is to make it easy to find, create and join volunteering events in your area.

The app is built with [React Native](https://reactnative.dev/) and [Expo](https://expo.dev/), and its scope includes:

- **Authentication**: users log in with their email and password. The session is cached on the device, so returning users go straight to the map while their access token is valid.
- **Events map**: volunteering events are displayed as markers on a map, with the number of events found.
- **Event management**: users can create new events (with a picture uploaded to an image hosting service) and see the details of each event.

The backend is a fake REST API served by [json-server](https://github.com/typicode/json-server) and [json-server-auth](https://github.com/jeremyben/json-server-auth), using the data in `db.json`. Images are uploaded to [ImgBB](https://api.imgbb.com/).

### Project structure

```
├── App.tsx                 # Root component: loads fonts and renders the navigation stack
├── app.config.ts           # Expo configuration
├── db.json                 # Data for the fake API (users and events)
├── map-style.json          # Custom style of the map
└── src
    ├── components          # Reusable UI components (BigButton, Spacer)
    ├── constants           # Shared constants (default map settings)
    ├── context             # React contexts (authenticated user)
    ├── images              # Images used by the app
    ├── pages               # App screens (Login, EventsMap)
    ├── routes              # Navigation stack
    ├── services            # API clients and local caching
    ├── types               # TypeScript types
    └── utils               # Helper functions
```

## Setting up the development environment

### Prerequisites

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) LTS (version 16 or 18, compatible with Expo SDK 47)
- [Yarn](https://classic.yarnpkg.com/) (optional; you can use npm instead)
- The [Expo Go](https://expo.dev/go) app installed on your mobile device, or an Android emulator / iOS simulator
- A free [ImgBB](https://imgbb.com/signup) account, to get an API key for image uploads

Your computer and your mobile device must be connected to the same network.

### Installing the project

1. Clone the repository and open its folder:

    ```
    git clone https://github.com/TechSkillsBVC/assignment-task5.git
    cd assignment-task5
    ```

2. Install the dependencies:

    ```
    yarn install
    ```

    or

    ```
    npm install
    ```

### Setting up the fake API (json-server)

Update the file `src/services/api.ts`.

Before running your 'json-server', get your computer's IP address and update your baseURL to `http://your_ip_address_here:3333` and then run:

```
npx json-server --watch db.json --port 3333 --host your_ip_address_here -m ./node_modules/json-server-auth
```

To access your server online without running json-server locally, you can set your baseURL to:

```
https://my-json-server.typicode.com/<your-github-username>/<your-github-repo>
```

To use `my-json-server`, make sure your `db.json` is located at the repo root.

The passwords of the users in `db.json` are stored as hashes. To create a user you can log in with, send a `POST` request to the `/register` endpoint of your local server, with an `email` and a `password` (at least 6 characters) in the body.

### Setting up the image upload API

Update the file `src/services/imageApi.ts`.

You can use any hosting service of your preference. In this case, we will use ImgBB API: https://api.imgbb.com/.
Sign up for free at https://imgbb.com/signup, get your API key and add it to the .env file in your root folder.

To run the app in your local environment, you will need to set the IMGBB_API_KEY when starting the app (see [Running the application](#running-the-application)).

When creating your app build or publishing, import your secret values to EAS running:

```
eas secret:push
```

## Running the application

1. Start the fake API, if you are running it locally (see [Setting up the fake API](#setting-up-the-fake-api-json-server)):

    ```
    npx json-server --watch db.json --port 3333 --host your_ip_address_here -m ./node_modules/json-server-auth
    ```

2. In a new terminal, start the app with your ImgBB API key:

    macOS / Linux:

    ```
    IMGBB_API_KEY="insert_your_api_key_here" npx expo start
    ```

    Windows (PowerShell):

    ```
    $env:IMGBB_API_KEY="insert_your_api_key_here"; npx expo start
    ```

3. Open the app:

    - On your mobile device, scan the QR code shown in the terminal with the Expo Go app (Android) or the Camera app (iOS).
    - On an emulator or simulator, press `a` for Android or `i` for iOS in the terminal.

You can also start the app with the scripts in `package.json`: `yarn start`, `yarn android`, `yarn ios` or `yarn web`.
