import api from './axios';

export const getMeals = async () => {
    const response = await api.get('/meals');
    return response.data;
};

export const createMeal = async (mealData) => {
    const response = await api.post('/meals', mealData); // Data: { name, foodItems: [{name, quantity, calories}] }
    return response.data;
};
