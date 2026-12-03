import axios from 'axios';

const BASE_URL = 'http://localhost:3000/api/cars';

export const fetchCars = async (searchParam = '', typeParam = 'All') => {
    try {
        const response = await axios.get(BASE_URL, {
            params: {
                search: searchParam,
                type: typeParam !== 'All' ? typeParam : undefined
            }
        });
        return response.data;
    } catch (error) {
        console.error("Помилка при завантаженні автомобілів:", error);
        throw error;
    }
};