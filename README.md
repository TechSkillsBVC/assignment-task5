# Volunteam App

## Project Overview

Volunteam is a mobile application designed to help users explore and interact with volunteer events. The application provides a map-based interface to display event locations and includes user authentication and navigation between application screens.

The application is developed using React Native, Expo, and TypeScript.

## Main Features

- User login and authentication.
- Map-based interface for viewing volunteer event locations.
- Navigation between application screens.
- Event location display using React Native Maps.
- Image uploading using the ImgBB API.
- Local data caching to improve data access.
- User interface components designed for mobile devices.

## Development Environment

The following tools and technologies are used to develop this project:

- Node.js
- npm
- React Native
- Expo
- TypeScript
- Visual Studio Code
- Android Emulator or a compatible mobile device
- JSON Server with JSON Server Auth
- ImgBB API

## Getting Started

### 1. Clone the Repository

Clone the project repository and navigate to the project folder.

```bash
git clone https://github.com/TechSkillsBVC/assignment-task5.git
cd assignment-task5
```

### 2. Install Dependencies

Install the project dependencies using npm.

```bash
npm install
```

### 3. Configure the API

The application uses a JSON Server API for authentication and data access.

Open `src/services/api.ts` and update the `baseURL` to match the IP address of your computer.

For example:

```text
http://your_ip_address_here:3333
```

To run the local JSON Server, use:

```bash
npx json-server --watch db.json --port 3333 --host your_ip_address_here -m ./node_modules/json-server-auth
```

Replace `your_ip_address_here` with your computer's IP address.

### Alternative: Online JSON Server

You can use My JSON Server instead of running a local server.

Update the API base URL to:

```text
https://my-json-server.typicode.com/<your-github-username>/<your-github-repo>
```

Make sure `db.json` is located in the root of the repository.

## Setting Up Image Uploads

The application uses ImgBB to upload images.

### 1. Create an ImgBB Account

Create an account on ImgBB and obtain an API key.

### 2. Configure the API Key

Add your API key to the `.env` file in the project root.

The image upload API is configured in:

`src/services/imageApi.ts`

### 3. Start the Application with the API Key

To start Expo with the ImgBB API key, use:

```bash
IMGBB_API_KEY="insert_your_api_key_here" npx expo start
```

Replace `insert_your_api_key_here` with your actual API key.

## Running the Application

After installing the dependencies and configuring the APIs, start the Expo development server:

```bash
npx expo start
```

You can then use the Expo development tools to run the application on an Android emulator or a compatible device.

## Application Structure

The project is organized into the following main folders:

- `src/components` – Reusable user interface components.
- `src/constants` – Shared configuration values and constants.
- `src/context` – Application context and shared state.
- `src/images` – Images and visual assets used by the application.
- `src/pages` – Application screens.
- `src/routes` – Navigation and routing configuration.
- `src/services` – API communication and caching services.
- `src/types` – TypeScript type definitions.
- `src/utils` – Utility functions.

## Technologies

- React Native
- Expo
- TypeScript
- React Navigation
- React Native Maps
- Axios
- AsyncStorage
- JSON Server
- ImgBB

## Deployment and Build Configuration

For application builds or publishing, configure secret values through EAS as required.

```bash
eas secret:push
```

Ensure that sensitive API keys are not exposed in public repositories.