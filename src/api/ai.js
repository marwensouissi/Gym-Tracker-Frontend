import api from './axios';

export const getWorkoutSuggestion = async (prompt) => {
    const response = await api.get('/ai/workout-suggestion', { prompt });
    return response.data;
};

export const getMealSuggestion = async (prompt) => {
    const response = await api.get('/ai/meal-suggestion', { prompt });
    return response.data;
};

export const getWeeklySummary = async (prompt) => {
    const response = await api.get('/ai/weekly-summary', { prompt });
    return response.data;
};
