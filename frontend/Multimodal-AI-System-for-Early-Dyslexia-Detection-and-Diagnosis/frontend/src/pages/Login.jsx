import React, { useState, useEffect } from 'react';
import { Container, Paper, TextField, Button, Typography, Box, Alert } from '@mui/material';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { login, user, loading } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [loadingState, setLoadingState] = useState(false);

    const from = location.state?.from?.pathname || "/dashboard";

    // 🔥 Redirect only when real user exists
    useEffect(() => {
        if (!loading && user && user.email) {
            navigate(from === "/login" ? "/dashboard" : from, { replace: true });
        }
    }, [user, loading, navigate, from]);

    const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setLoadingState(true);

    try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });

        const data = await response.json();

        if (!response.ok || data.error) {
            throw new Error(data.error || data.detail || 'Invalid email or password');
        }

        await login({ token: data.access_token });

    } catch (err) {
        setErrorMessage(err.message);
    } finally {
        setLoadingState(false);
    }
};

    return (
        <Container maxWidth="sm" sx={{ py: 10 }}>
            <Paper elevation={3} sx={{ p: 5, borderRadius: 4 }}>
                <Typography variant="h3" align="center" gutterBottom color="primary">
                    Login
                </Typography>

                <Typography variant="body1" align="center" sx={{ mb: 4 }} color="text.secondary">
                    Welcome back to DysDiTect
                </Typography>

                <form onSubmit={handleLogin}>
                    <TextField
                        fullWidth
                        label="Email Address"
                        variant="outlined"
                        margin="normal"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <TextField
                        fullWidth
                        label="Password"
                        type="password"
                        variant="outlined"
                        margin="normal"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {errorMessage && (
                        <Alert severity="error" sx={{ mt: 2 }}>
                            {errorMessage}
                        </Alert>
                    )}

                    <Button
                        fullWidth
                        variant="contained"
                        size="large"
                        type="submit"
                        disabled={loadingState}
                        sx={{ mt: 4, mb: 2, color: 'white', py: 1.5 }}
                    >
                        {loadingState ? 'Signing In...' : 'Sign In'}
                    </Button>
                </form>

                <Box sx={{ textAlign: 'center', mt: 2 }}>
                    <Typography variant="body2">
                        Don't have an account?{" "}
                        <Link to="/signup" style={{ color: '#2D9CDB', fontWeight: 'bold' }}>
                            Sign Up
                        </Link>
                    </Typography>
                </Box>
            </Paper>
        </Container>
    );
};

export default Login;