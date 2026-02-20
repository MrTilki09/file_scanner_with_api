import { api } from "./client"; // Assuming you named the wrapper file client.ts

/**
 * Fetch Profile Information
 */
export const GetProfileDataApi = async () => {
    // .get() handles headers and token automatically
    return await api.get('/user/profile/info');
}

/**
 * Fetch User Companies
 */
export const getUserCompanies = async () => {
    const data = await api.get('/user/companies');
    console.log("Fetched user companies:", data);
    return data;
}

/**
 * Fetch User Categories
 */
export const GetUserCategories = async () => {
    const data = await api.get('/user/categories');
    console.log("Fetched user categories:", data);
    return data;
}

/**
 * Upload File (Handles FormData automatically)
 */
export const UploadFile = async (formData: FormData) => {
    // The wrapper checks if body is FormData and skips 'Content-Type' automatically
    // to allow the browser to set the boundary.
    return await api.post('/user/storage_files/upload', formData);
}