import api from './axios';

export const getWorkouts = async () => {
    const response = await api.get('/workouts');
    return response.data;
};

export const createWorkout = async (workoutData) => {
    const response = await api.post('/workouts', workoutData); // Data should match schema: { type, exercises, duration, notes }
    return response.data;
};
