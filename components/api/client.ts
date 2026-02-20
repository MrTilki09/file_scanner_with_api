import AsyncStorage from "@react-native-async-storage/async-storage";

export const API_URL = "https://demo.docasist.com/api";

async function request(endpoint: string, options: RequestInit = {}) {
    const url = `${API_URL}${endpoint}`;
    
    // 1. Get Token automatically
    const token = await AsyncStorage.getItem('userToken');

    // 2. Setup Base Headers
    const headers: Record<string, string> = {
        'Accept': 'application/json',
        ...(options.headers as Record<string, string>),
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    // 3. Smart Content-Type
    // If body is FormData (file upload), we MUST NOT set 'Content-Type'. 
    // The browser/fetch adds the boundary automatically.
    const isFormData = options.body instanceof FormData;
    if (!isFormData && options.body) {
        headers['Content-Type'] = 'application/json';
    }

    try {
        const response = await fetch(url, { ...options, headers });
        
        // 4. Centralized Parsing
        const data = await response.json().catch(() => ({}));

        // 5. Centralized Error Handling
        if (!response.ok) {
            const error = new Error(data.message || `İşlem başarısız: ${response.status}`);
            (error as any).status = response.status;
            (error as any).data = data;
            throw error;
        }

        return data;
    } catch (err: any) {
        if (err.message === 'Network request failed') {
            err.message = 'İnternet bağlantısı yok.';
        }
        throw err;
    }
}

export const api = {
    get: (url: string) => request(url, { method: 'GET' }),
    post: (url: string, body: any) => request(url, { 
        method: 'POST', 
        body: body instanceof FormData ? body : JSON.stringify(body) 
    }),
    // ... add put/delete if needed
};