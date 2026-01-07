import axios from "axios";
 
const API_URL = "http://localhost:3000/api" ;

export const createCars = (carsData) => {
    return axios.post(`${API_URL}'/cars`, carsData)
}; 

export const fetchAllCars = () => {
    return axios.get(`${API_URL}'/cars`);
};

export const filterCars = (params) => {
    return axios.get(`${API_URL}'/cars/filter`, {params});
}

export const fetchCarsWithPagination = (page = 1, limit = 10) => {
    return axios.get(`${API_BASE_URL}/cars/pagination`, {
        params: { page, limit }
    });
};

export const getCarById = (id) => {
    return axios.get(`${API_BASE_URL}/car/${id}`);
};

export const addToWishlist = (id) => {
    return axios.patch(`${API_BASE_URL}/car/${id}`);
};

export const  searchCar = (searchTerm) => {
    return axios.get(`${API_URL}/searchCar`,{
        params: {searchCar}
    });
};