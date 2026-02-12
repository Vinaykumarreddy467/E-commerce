import axios from "axios";
import { USERS } from "../apiurls";

const USER_KEY = 'currentUser';
const USERS_API = USERS;

const normalizeUser = (user) => ({
    ...user,
    password: undefined,
});

export const fetchAllUsers = async () => {
    try {
        const response = await axios.get(USERS_API);
        return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
        console.error('Error fetching users:', error);
        return [];
    }
};

export const loginUser = async (username, password) => {
    try {
        const users = await fetchAllUsers();
        const user = users.find(u => u.username === username && u.password === password);

        if (!user) {
            return {
                success: false,
                message: 'Invalid username or password'
            };
        }

        const loggedInUser = normalizeUser(user);
        localStorage.setItem(USER_KEY, JSON.stringify(loggedInUser));

        return {
            success: true,
            message: 'Login successful',
            user: loggedInUser
        };
    } catch (error) {
        console.error('Error logging in:', error);
        return {
            success: false,
            message: 'Failed to login'
        };
    }
};

export const logoutUser = () => {
    try {
        localStorage.removeItem(USER_KEY);
        return {
            success: true,
            message: 'Logout successful'
        };
    } catch (error) {
        console.error('Error logging out:', error);
        return {
            success: false,
            message: 'Failed to logout'
        };
    }
};


export const getCurrentUser = () => {
    try {
        const user = localStorage.getItem(USER_KEY);
        return user ? JSON.parse(user) : null;
    } catch (error) {
        console.error('Error getting current user:', error);
        return null;
    }
};

export const isUserLoggedIn = () => {
    return getCurrentUser() !== null;
};

export const getUserById = async (userId) => {
    try {
        const response = await axios.get(`${USERS_API}/${userId}`);
        return response.data ? normalizeUser(response.data) : null;
    } catch (error) {
        console.error('Error getting user by ID:', error);
        return null;
    }
};
