import axios, { AxiosResponse } from 'axios';
import { getEnvironentVariable } from '../utils';

// You can use any hosting service of your preference.
// In this case, we will use ImgBB API: https://api.imgbb.com/.
//
// Sign up for free at https://imgbb.com/signup
// Get your API key and add it to the .env file in your root folder.
//
// To run the app in your local environment, you will need to set the IMGBB_API_KEY
// when starting the app using:
// 'IMGBB_API_KEY="insert_your_api_key_here" npx expo start'
//
// When creating your app build or publishing, do not forget to run 'eas secret:push' command
// to import your secret values to EAS.

/**
 * Configured Axios client for uploading images to the ImgBB API (`https://api.imgbb.com/1`).
 *
 * Capability: Attaches `multipart/form-data` headers and passes `IMGBB_API_KEY` from
 * `getEnvironentVariable('IMGBB_API_KEY')` as a default query parameter on requests.
 *
 * Class/Module Responsibility: Image upload service module (uses an Axios instance and exported
 * helper function rather than a custom class); configures ImgBB API access for image uploads.
 *
 * @type {import('axios').AxiosInstance}
 */

const imageApi = axios.create({
    baseURL: 'https://api.imgbb.com/1',
    headers: { 'Content-Type': 'multipart/form-data' },
    params: { key: getEnvironentVariable('IMGBB_API_KEY') },
});

/**
 * Uploads a base64-encoded image string to ImgBB via `/upload`.
 *
 * Capability: Creates a `FormData` payload with `imageBase64` appended under the `'image'` field
 * and sends a `POST` request to `/upload` using `imageApi`.
 *
 * @param {string} imageBase64 - Base64-encoded image data string to upload.
 * @returns {Promise<AxiosResponse>} Promise resolving with the Axios HTTP response from ImgBB.
 */

export const uploadImage = (imageBase64: string): Promise<AxiosResponse> => {
    const data = new FormData();
    data.append('image', imageBase64);

    return imageApi.post('/upload', data);
};
