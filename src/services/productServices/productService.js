import axios from "axios";
import { API_URL, Categories_URL } from "../apiurls";

const API_BASE = API_URL;
const CATEGORIES_URL = Categories_URL;

export const getCategories = async () => {
    try {
        const response = await axios.get(CATEGORIES_URL);
        return response.data;
    } catch (error) {
        console.error("Error fetching categories:", error);
        throw error;
    }
};

export const fetchProductsByCategory = async (category) => {
    try {
        const url = `${API_BASE}/category/${encodeURIComponent(category)}`;
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        console.error("Error fetching products by category:", error);
        throw error;
    }
};

export const getProductById = async (id) => {
    try {
        const url = `${API_BASE}/${id}`;
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        console.error("Error fetching product by ID:", error);
        throw error;
    }
};

export const getMethod = async (URL) => {
    try {
        const response = await axios.get(URL);
        return response.data;
    } catch (error) {
        console.error("Error fetching data:", error);
        throw error;
    }
};
