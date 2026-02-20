import { api } from './client';

export const LoginApi = async (phone: string, password: string) => {
    // Wrapper handles: stringify, status check, error throwing, and JSON parsing
    const data = await api.post('/auth/login', { phone, password });
    
    if (!data.token) throw new Error("No token received.");
    return data.token;
};

export const LogOutApi = async () => {
    // Wrapper handles: stringify, status check, error throwing, and JSON parsing
    await api.post('/auth/signout',{});
};

export const CheckAuthApi = async () => {
    try {
        const data = await api.get('/auth/check');
        return Boolean(data && data.authenticated);
    } catch (error) {
        // We catch here because we just want to return false on failure
        return false;
    }
};

// NEW: Example for your File Upload from the previous code
export const UploadFile = async (formData: FormData) => {
    // Wrapper detects FormData and skips JSON.stringify
    return await api.post('/files/upload', formData);
};