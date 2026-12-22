import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../header/header.jsx';
import classes from './Auth.module.scss';

export default function RegisterPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [userAge, setUserAge] = useState('');
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setLoading(true);
        setIsError(false);

        try {
            const response = await axios.post('http://localhost:3000/api/auth/register', {
                name_user: username,
                password: password,
                age_user: userAge,
            });

            setMessage(response.data.message || 'Регистрация успешна!');
            setUsername('');
            setPassword('');
            setUserAge('');

            setTimeout(() => {
                navigate('/login');
            }, 1000);
        } catch (error) {
            setMessage(error.response?.data?.error || 'Ошибка регистрации');
            setIsError(true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className={classes.authPage}>
            <Header />

            <section className={classes.container}>
                <div className={classes.authCard}>
                    <span className={classes.subtitle}>Welcome</span>
                    <h2>Create Account</h2>

                    <form className={classes.form} onSubmit={handleSubmit}>
                        <input
                            type="text"
                            placeholder="Login"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <input
                            type="text"
                            placeholder="Age"
                            value={userAge}
                            onChange={(e) => setUserAge(e.target.value)}
                            required
                        />

                        {message && (
                            <p className={isError ? classes.errorMsg : classes.successMsg}>
                                {message}
                            </p>
                        )}

                        <button type="submit" className={classes.submitBtn} disabled={loading}>
                            {loading ? 'Loading...' : 'REGISTER'}
                        </button>
                    </form>

                    <div className={classes.switchBox}>
                        <p>Already have an account?</p>
                        <NavLink to="/login" className={classes.switchBtn}>
                            Log In
                        </NavLink>
                    </div>
                </div>
            </section>
        </main>
    );
}