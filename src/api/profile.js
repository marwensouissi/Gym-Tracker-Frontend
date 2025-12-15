import api from './axios';

export const getProfile = async () => {
    try {
        const response = await api.get('/profile');
        return response.data;
    } catch (error) {
        if (error.response && error.response.status === 404) {
            return null; // Profile not found
        }
        throw error;
    }
};

export const createOrUpdateProfile = async (profileData) => {
    const response = await api.post('/profile', profileData);
    return response.data;
};

export const updateWeight = async (weightData) => {
    const response = await api.put('/profile/weight', weightData); // { weight, unit }
    return response.data;
};

export const getWeightHistory = async () => {
    const response = await api.get('/profile/weight-history');
    return response.data;
};
