import React, { useState } from 'react';
import { loginUser } from '../../../services/userServices/userService';
import { useNavigate } from 'react-router-dom';
import styles from './login.module.css';

const Login = () => {
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setLoading(true);

        const result = await loginUser(formData.username, formData.password);

        setLoading(false);

        if (result.success) {
            setMessage(result.message);
            setTimeout(() => {
                navigate('/');
            }, 1000);
        } else {
            setMessage(result.message);
        }
    };

    return (
        <div className={styles.loginContainer}>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <label htmlFor="username">Username:</label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        required
                        disabled={loading}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        disabled={loading}
                    />
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? 'Logging in...' : 'Login'}
                </button>
            </form>

            {message && (
                <div className={`${styles.message} ${message.includes('successful') ? styles.success : styles.error}`}>
                    {message}
                </div>
            )}
        </div>
    );
};

export default Login;