import axios, { AxiosResponse } from 'axios';

/**
 * Axios API client.
 *
 * Responsibilities:
 * - Creates a reusable Axios instance for API requests.
 * - Defines the base URL used to connect to the backend server.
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
    // To use `my-json-server`, make sure `db.json` is located at the repo root.

    // Base address used to send API requests to the backend.
    baseURL: 'http://0.0.0.0:3333',
});

/**
 * Authenticates a user through the backend API.
 *
 * @param email - The user's email address.
 * @param password - The user's password.
 * @returns A Promise containing the Axios response from the login request.
 *
 * Sends a POST request to the /login endpoint with the email and password.
 */
export const authenticateUser = (email: string, password: string): Promise<AxiosResponse> => {
    return api.post(`/login`, { email, password });
};