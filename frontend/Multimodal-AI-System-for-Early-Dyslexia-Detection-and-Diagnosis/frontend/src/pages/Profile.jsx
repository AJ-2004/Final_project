import React, { useEffect, useState } from 'react';
import { Container, Paper, Typography, Box, CircularProgress, Alert } from '@mui/material';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
    const { user } = useAuth();
    const [profileData, setProfileData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
    const fetchProfile = async () => {
        const token = localStorage.getItem("token");

        console.log("USER:", user);
        console.log("TOKEN:", token);

        if (!token) {
            setLoading(false);
            return;
        }

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/users/profile`, {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            });

            const data = await response.json();

            console.log("PROFILE DATA:", data);

            if (!response.ok) {
                throw new Error(data.detail || 'Failed to fetch profile');
            }

            setProfileData(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    fetchProfile();
}, []);

    if (loading) {
        return <Box display="flex" justifyContent="center" mt={10}><CircularProgress /></Box>;
    }

    return (
        <Container maxWidth="md" sx={{ py: 8 }}>
            <Paper elevation={3} sx={{ p: 5, borderRadius: 4 }}>
                <Typography variant="h3" color="primary" gutterBottom>My Profile</Typography>
                
                {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
                
                {profileData && (
                    <Box mt={4}>
                        <Typography variant="h6" sx={{ mb: 2 }}><strong>First Name:</strong> {profileData.first_name}</Typography>
                        <Typography variant="h6" sx={{ mb: 2 }}><strong>Last Name:</strong> {profileData.last_name}</Typography>
                        <Typography variant="h6" sx={{ mb: 2 }}><strong>Email:</strong> {profileData.email}</Typography>
                        <Typography variant="h6" sx={{ mb: 2 }}><strong>Role:</strong> {profileData.role}</Typography>
                        
                        {localStorage.getItem('screening_done') === 'true' && (
                            <Box mt={4} p={3} sx={{ bgcolor: '#FFFBE6', borderRadius: 2, border: '1px solid #FFE58F' }}>
                                <Typography variant="h5" color="secondary" gutterBottom>Screening Results</Typography>
                                <Typography variant="h6" sx={{ mb: 1 }}><strong>Risk Level:</strong> {localStorage.getItem('riskLevel')}</Typography>
                                <Typography variant="h6"><strong>Confidence Percentage:</strong> {localStorage.getItem('riskConfidence')}%</Typography>
                            </Box>
                        )}
                    </Box>
                )}
            </Paper>
        </Container>
    );
};

export default Profile;
