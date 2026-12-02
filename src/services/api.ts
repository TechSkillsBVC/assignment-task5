import axios, { AxiosResponse } from 'axios';

/**
 * Configured Axios HTTP client instance for communicating with the backend/mock API.
 *
 * Capability: Sends HTTP requests using `baseURL` (`http://0.0.0.0:3333` by default, or a
 * local IP / `my-json-server` URL when configured).
 *
 * Class/Module Responsibility: API service module (uses Axios instance and exported helper
 * functions rather than a custom class); centralizes base API request configuration.
 *
 * @type {import('axios').AxiosInstance}
 */

const api = axios.create({
    // Before running your 'json-server', get your computer's IP address and
    // update your baseURL to `http://your_ip_address_here:3333` and then run:
    // `npx json-server --watch db.json --port 3333 --host your_ip_address_here`
    //
    // To access your server online without running json-server locally,
    // you can set your baseURL to:
    // `https://my-json-server.typicode.com/<your-github-username>/<your-github-repo>`
    //
    // To use `my-json-server`, make sure your `db.json` is located at the repo root.

    baseURL: 'http://0.0.0.0:3333',
});

/**
 * Authenticates a user against the `/login` endpoint with email and password credentials.
 *
 * Capability: Sends an HTTP `POST` request to `/login` with `{ email, password }` via the `api` client.
 *
 * @param {string} email - User email address submitted for authentication.
 * @param {string} password - Plaintext password submitted for authentication.
 * @returns {Promise<AxiosResponse>} Promise resolving with the Axios HTTP response from `/login`.
 */

export const authenticateUser = (email: string, password: string): Promise<AxiosResponse> => {
    return api.post(`/login`, { email, password });
};
