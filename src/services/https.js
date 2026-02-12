import axios from "axios";


export const postMethod = async (URL, payload) => {
    try {
        const response = await axios.post(URL, payload);
        const data = response.data;
        return data;
    } catch (error) {
        console.error('Error posting data:', error);
        throw error;
    }
};

export const deleteMethod = async (URL) => {
    try {
        const response = await axios.delete(URL);
        const data = response.data;
        return data;
    } catch (error) {
        console.error('Error deleting data:', error);
        throw error;
    }
};

export const putMethod = async (URL, payload) => {
    try {
        const response = await axios.put(URL, payload);
        const data = response.data;
        return data;
    } catch (error) {
        console.error('Error updating data:', error);
        throw error;
    }
};