# Volunteam App

## About the project

Volunteam is a mobile app that connects volunteers with community events. Its goal is to make it easy to
find places to volunteer nearby: after logging in, users see upcoming volunteering events as markers. The app will also let users see an event's details, join events as volunteers, and create new events.

The app is built with React Native, Expo and TypeScript. 

## Setting up the development environment

1. Install [Node.js](https://nodejs.org/) (LTS version) and [Yarn](https://yarnpkg.com/)
   (`npm install --global yarn`).
2. Install a code editor, such as [Visual Studio Code](https://code.visualstudio.com/).
3. Get a device to run the app on, either:
    - the **Expo Go** app on your phone (from the App Store or Google Play), or
    - an Android emulator ([Android Studio](https://developer.android.com/studio)) or, on macOS, an iOS
      simulator (Xcode).
4. Clone this repository and install its dependencies from the project folder:

    ```
    git clone <repository-url>
    cd <repository-folder>
    yarn install
    ```

5. Set up the fake API and the image upload API, as described in the next two sections.

## Setting up the fake API (json-server)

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

## Setting up the image upload API

Update the file `src/services/imageApi.ts`.

You can use any hosting service of your preference. In this case, we will use ImgBB API: https://api.imgbb.com/.
Sign up for free at https://imgbb.com/signup, get your API key and add it to the .env file in your root folder.

To run the app in your local environment, you will need to set the IMGBB_API_KEY when starting the app using:

```
IMGBB_API_KEY="insert_your_api_key_here" npx expo start
```

When creating your app build or publishing, import your secret values to EAS running:

```
eas secret:push
```

## Running the application

1. Start the fake API in a terminal (replace `your_ip_address_here` with your computer's IP address, the
   same one you set in `src/services/api.ts`) and leave it running:

    ```
    npx json-server --watch db.json --port 3333 --host your_ip_address_here -m ./node_modules/json-server-auth
    ```

    Skip this step if you use `my-json-server` instead.

2. In a second terminal, start the app with your ImgBB API key:

    ```
    IMGBB_API_KEY="insert_your_api_key_here" npx expo start
    ```

3. Open the app:
    - **On your phone:** scan the QR code shown in the terminal with Expo Go (Android) or the Camera app
      (iOS). Your phone must be on the same Wi-Fi network as your computer.
    - **On an emulator or simulator:** press `a` for Android or `i` for iOS in the terminal.

4. Log in with a user from `db.json`. Passwords in `db.json` are stored encrypted, so if you don't know
   one, create your own user on the fake API (the email must end in a 3-letter domain such as `.com`, and
   the password must have at least 6 characters):

    ```
    curl -X POST http://your_ip_address_here:3333/register \
         -H "Content-Type: application/json" \
         -d '{"email": "you@example.com", "password": "secret123", "name": {"first": "Your", "last": "Name"}, "mobile": "(000) 000-0000"}'
    ```

You can also start the app with `yarn start`, `yarn android` or `yarn ios`, but remember to set
`IMGBB_API_KEY` first.
