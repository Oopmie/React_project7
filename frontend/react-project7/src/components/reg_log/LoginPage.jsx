import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../header/header.jsx';
import classes from './Auth.module.scss';

export default function LoginPage() {
    const [loginUsername, setLoginUsername] = useState('');
    const [loginPassword, setLoginPassword] = useState('');
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage('');
        setLoading(true);
        setIsError(false);

        try {
            const response = await axios.post('http://localhost:3000/api/auth/login', {
                name_user: loginUsername,
                password: loginPassword,
            });

            localStorage.setItem('token', response.data.token);
            setMessage('Вход успешен!');
            setLoginUsername('');
            setLoginPassword('');

            setTimeout(() => {
                navigate('/');
            }, 800);
        } catch (error) {
            setMessage(error.response?.data?.error || 'Неверные данные');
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
                    <span className={classes.subtitle}>Welcome Back</span>
                    <h2>Log In</h2>

                    <form className={classes.form} onSubmit={handleLogin}>
                        <input
                            type="text"
                            placeholder="Login"
                            value={loginUsername}
                            onChange={(e) => setLoginUsername(e.target.value)}
                            required
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                            required
                        />

                        {message && (
                            <p className={isError ? classes.errorMsg : classes.successMsg}>
                                {message}
                            </p>
                        )}

                        <button type="submit" className={classes.submitBtn} disabled={loading}>
                            {loading ? 'Loading...' : 'LOG IN'}
                        </button>
                    </form>

                    <div className={classes.switchBox}>
                        <p>Don't have an account yet?</p>
                        <NavLink to="/register" className={classes.switchBtn}>
                            Register
                        </NavLink>
                    </div>
                </div>
            </section>
        </main>
    );
}