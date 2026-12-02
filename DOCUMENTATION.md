# Application & Repository Documentation
**Project 3 — Code & Repository Documentation**

---

## 1. Project Scope & Goals

### Non-Technical Overview
This mobile application is an Expo React Native events and location app where users can sign in, view event locations on an interactive map, and prepare for event creation and image uploads. It is designed to give users a simple sign-in flow and a map view of nearby or listed events while keeping session data available across screens.

### Technical Overview & Scope
- **Framework & Platform:** Built with React Native and Expo, using React Navigation (`@react-navigation/stack`), `react-native-maps` (`PROVIDER_GOOGLE`), `AsyncStorage`, and `axios`.
- **In Scope:**
  - User authentication flow (`Login` screen, email/password validation, token expiration checks, `AuthenticationContext`, and `AsyncStorage` caching).
  - Stack navigation between `Login` and `EventsMap` (`Routes`).
  - Map view (`EventsMap`) with custom styling, default region/padding constants, event markers, and logout handling.
  - API and storage helpers (`api` client, `caching` service, `uploadImage` service for ImgBB, and `utils` helpers).
- **Out of Scope / Stubbed in Current Code:** Full backend persistence beyond configured endpoints, complete `handleNavigateToCreateEvent` / `handleNavigateToEventDetails` flows on `EventsMap`, and production app-store signing/publishing outside the course deployment task.
- **Classes vs. Modules Note:** This codebase is organized around React functional components, React Context, TypeScript interfaces, and exported helper functions/clients rather than custom ES6 classes.

---

## 2. Development Environment Setup

### Prerequisites
- **Node.js** (LTS, e.g., Node 18 or 20) and **npm** (or Yarn).
- **Expo Go** on an Android/iOS device, or an **Android Emulator / iOS Simulator**.
- Optional backend/mock server (`json-server`) if testing login requests locally, and an **ImgBB** API key (`IMGBB_API_KEY`) if testing image uploads.

### Setup Steps
1. Clone the repository and open a terminal in the project root:
   ```bash
   git clone <repository-url>
   cd <project-folder>
   npm install
   ```


## 3. How to Run the Application

### Steps to Run
  1. npx expo start
  2. npx json-server --watch db.json --port 3333 --host <your_ip_address>
  3. Open application in Expo Go app by scanning on your phone or pressing a to open on emulator.

### `src/components/` — Reusable UI Building Blocks
Reusable visual elements used across screens so buttons and spacing look consistent.

- **`BigButton`**: A large, rounded action button with optional left icon and label for primary user actions.
  - *Props:* `label` (string, required), `color` (string, required), `onPress` (`() => void`, required), `featherIconName` (optional Feather icon name), `style` (optional style object), `disabled` (optional boolean).
  - *Output / Behavior:* Renders a `RectButton` with icon + label and fires `onPress` on tap.
- **`Spacer`**: Adds clean empty space (vertically or horizontally) between elements so layouts are not cramped.
  - *Props:* `size` (number, default `8`), `horizontal` (boolean, default `false`).
  - *Output / Behavior:* Renders a sized `View` (`height` for vertical, `width` for horizontal).

  ### 4.2 Map & App Constants (`src/constants/`)
Shared configuration values that keep map coordinates, zoom levels, and screen padding consistent across the app.

- **`DEFAULT_POSITION`**
  - *Non-Technical Description:* Starting map center point used before the user's live location is loaded.
  - *Technical Value & Type:* `LatLng` (`latitude: 51.03`, `longitude: -114.093`).
- **`DEFAULT_DELTA`**
  - *Non-Technical Description:* Default zoom distance shown around the map center.
  - *Technical Value & Type:* `{ latitudeDelta: 0.008, longitudeDelta: 0.008 }`.
- **`DEFAULT_REGION`**
  - *Non-Technical Description:* Complete starting map view combining the default center point and zoom level.
  - *Technical Value & Type:* `Region` (spreads `DEFAULT_POSITION` and `DEFAULT_DELTA`).
- **`EDGE_PADDING`**
  - *Non-Technical Description:* Safe margin space around map views so pins or camera targets do not sit under bars or buttons.
  - *Technical Value & Type:* `EdgePadding` (`top: 64`, `right: 16`, `bottom: 104`, `left: 16`).

  ### 4.3 Application Context (`src/context/`)
Shares global state across screens and components so user information does not have to be passed manually through every layer.

- **`AuthenticationContext` (`AuthenticationContextObject`)**
  - *Non-Technical Description:* Holds the signed-in user's details and lets screens update or clear the active user session.
  - *Technical Capabilities:* Creates a React context typed as `AuthenticationContextObject | null` (defaulting to `null`).
  - *Properties / State:* `value` (`User`, current user object) and `setValue` (`(newValue: User | undefined) => void`, updates or clears user state and returns `void`).

  ### 4.4 Screens & Pages (`src/pages/`)
Full-screen views representing app screens and user flows.

- **`EventsMap`**
  - *Non-Technical Description:* Shows a map with event location pins, a button to log out, and a bottom bar with a button to add an event.
  - *Technical Capabilities:* Renders a `MapView` (`PROVIDER_GOOGLE`) with custom map JSON styling, fits coordinates on layout using `EDGE_PADDING`, renders custom marker images from `events`, includes placeholder handlers (`handleNavigateToCreateEvent`, `handleNavigateToEventDetails`), and runs `handleLogout` to clear `userInfo` and `accessToken` from `AsyncStorage`, reset `AuthenticationContext`, and navigate to `'Login'`.
  - *Props / Inputs:* `props` (`StackScreenProps<any>`, uses `navigation`).
  - *Outputs:* Returns the screen JSX element; `handleLogout` returns `Promise<void>` after clearing storage and navigating.

  - **`Login`**
  - *Non-Technical Description:* Lets users sign in with their email and password, shows clear error messages if inputs are invalid or login fails, and automatically opens the events map if already signed in with a valid session.
  - *Technical Capabilities:* Uses `AuthenticationContext`, `useIsFocused`, `api.authenticateUser`, `sanitizeEmail`, `validateEmail`, `isTokenExpired`, `getFromCache`, and `setInCache`; renders `LinearGradient`, `KeyboardAwareScrollView`, `TextInput` fields, `BigButton`, and `Spinner`, then navigates to `'EventsMap'` on success.
  - *Props / Inputs:* `{ navigation }` from `StackScreenProps<any>`. Internal helpers take no parameters (`handleAuthentication`, `formIsValid`, `isPasswordInvalid`, `isEmailInvalid`).
  - *Outputs:* Returns the rendered `Login` screen JSX; `formIsValid`, `isPasswordInvalid`, and `isEmailInvalid` return `boolean` values, while `handleAuthentication` updates state, cache, context, and navigation (`void`).

  ### 4.5 Navigation & Routing (`src/routes/`)
Defines how users move between screens and provides shared user session state at the root of the navigation tree.

- **`Routes`**
  - *Non-Technical Description:* Sets up the app's screen flow (`Login` and `EventsMap`) and shares the signed-in user state across screens.
  - *Technical Capabilities:* Creates a stack navigator (`Navigator` / `Screen`) inside `NavigationContainer` with `headerShown: false` and `cardStyle: { backgroundColor: '#F2F3F5' }`, and supplies `AuthenticationContext.Provider` with `value` and `setValue`.
  - *Inputs / Props:* Takes no props. Uses internal state `authenticatedUser` (`User | undefined`) and `setAuthenticatedUser`.
  - *Outputs:* Returns the JSX element containing `AuthenticationContext.Provider` and `NavigationContainer`.

  ### 4.6 API & Data Services (`src/services/`)
Handles external network requests and backend communication (such as user sign-in via a local `json-server` or hosted mock endpoint).

- **`api` (Axios Instance)**
  - *Non-Technical Description:* Connects the mobile app to the backend or mock server address.
  - *Technical Capabilities:* Preconfigured `axios.create` instance using `baseURL` (`http://0.0.0.0:3333` by default; can point to a local IP running `json-server` on port `3333` or a `my-json-server` URL).
- **`authenticateUser`**
  - *Non-Technical Description:* Sends the user's email and password to the server to log them in.
  - *Technical Capabilities:* Performs `api.post('/login', { email, password })`.
  - *Inputs:* `email` (`string`), `password` (`string`).
  - *Outputs:* `Promise<AxiosResponse>`.

  - **`getFromNetworkFirst`**, **`setInCache`**, and **`getFromCache`** (`src/services/caching`)
  - *Non-Technical Description:* Saves app data locally on the device so the app can try to load fresh data first and fall back to saved data if the network request fails.
  - *Technical Capabilities:* Uses `@react-native-async-storage/async-storage` to serialize/write JSON (`setInCache`), read/parse JSON or reject when missing (`getFromCache`), and run a network promise with automatic cache saving and cache fallback on error (`getFromNetworkFirst`).
  - *Inputs & Outputs:*
    - `getFromNetworkFirst<T>(key: string, request: Promise<T>)` -> `Promise<T>`.
    - `setInCache(key: string, value: any)` -> `Promise<void>` from `AsyncStorage.setItem`.
    - `getFromCache<T>(key: string)` -> `Promise<T>` (rejects if key is not found).

    - **`imageApi` & `uploadImage`** (Image upload service)
  - *Non-Technical Description:* Uploads user-selected images to the ImgBB image-hosting service so they can be stored and shared in the app.
  - *Technical Capabilities:* Configures an `axios.create` client (`https://api.imgbb.com/1`) with `multipart/form-data` headers and `IMGBB_API_KEY` query parameter via `getEnvironentVariable('IMGBB_API_KEY')`; `uploadImage` packages `imageBase64` into `FormData` and calls `POST /upload`.
  - *Inputs & Outputs:*
    - `uploadImage(imageBase64: string)` -> `Promise<AxiosResponse>`.

    ### 4.7 Data Types & Interfaces (`src/types/` and `src/@types/`)
Defines shared TypeScript data shapes used across screens, context, and API/storage modules.

- **`User`** (`src/types/User`)
  - *Non-Technical Description:* Describes the basic details stored for a user, such as their first and last name, email, ID, and mobile number.
  - *Technical Capabilities:* Exports the `User` TypeScript interface with `name: { first: string; last: string }`, `email: string`, `id: string`, and `mobile: string`.
  - *Fields / Properties:* `name` (`{ first: string; last: string }`), `email` (`string`), `id` (`string`), and `mobile` (`string`).

  ### 4.8 Utility Helpers (`src/utils/`)
Shared helper functions for formatting values, validating inputs, working with dates, reading Expo config values, building map links, and checking token expiration.

- **`formatBytes(bytes: number, decimals = 2)` -> `string`**: Converts byte counts into readable units (`Bytes` through `YB`).
- **`formatAMPM(date: Date)` -> `string`**: Formats a date into a clock string with `am` or `pm`.
- **`addHours(dateTime: Date, hoursToAdd: number)` -> `Date`**: Returns a new `Date` shifted by the given number of hours.
- **`updateDateWithNewTime(existingDate: Date, newTime: Date)` -> `Date`**: Combines the date from `existingDate` with the hours and minutes from `newTime`.
- **`sanitizeEmail(email: string)` -> `string`**: Trims whitespace and lowercases an email address.
- **`validateEmail(email: string)` -> `boolean`**: Checks whether a trimmed, lowercased email matches the validation pattern.
- **`parseDateFieldFromJSONResponse(array: [], fieldName: string)` -> `any[]`**: Converts a specified property on each array item into a `Date`.
- **`castToNumber(text: string)` -> `number`**: Converts text into a number via `Number(text)`.
- **`getEnvironentVariable(variableName: string)` -> `any`**: Reads a value from `Constants.expoConfig?.extra` and warns if absent.
- **`getMapsUrl(coordinates: LatLng)` -> `string`**: Returns an iOS `maps:` link or Android/other `geo:` link for the given coordinates.
- **`isTokenExpired(token: string)` -> `boolean`**: Decodes a JWT and returns `true` if its expiration time (`exp`) has passed.