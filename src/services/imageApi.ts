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
// When creating your app build or publishing, do not forget to run 'eas secret:push'
// command to import your secret values to EAS.

/**
 * Axios client for the ImgBB image-hosting API.
 *
 * Responsibilities:
 * - Defines the ImgBB API base URL.
 * - Sets the request content type for image uploads.
 * - Includes the ImgBB API key in requests.
 */
const imageApi = axios.create({
    baseURL: 'https://api.imgbb.com/1',
    headers: { 'Content-Type': 'multipart/form-data' },
    params: { key: getEnvironentVariable('IMGBB_API_KEY') },
});

/**
 * Uploads an image to ImgBB.
 *
 * @param imageBase64 - The image data encoded as a Base64 string.
 * @returns A Promise containing the Axios response from the ImgBB API.
 *
 * Creates FormData containing the image and sends a POST request
 * to the /upload endpoint.
 */
export const uploadImage = (imageBase64: string): Promise<AxiosResponse> => {
    // Creates a form-data object for the image upload.
    const data = new FormData();

    // Adds the Base64 image data to the form.
    data.append('image', imageBase64);

    // Sends the image to ImgBB and returns the API response.
    return imageApi.post('/upload', data);
};