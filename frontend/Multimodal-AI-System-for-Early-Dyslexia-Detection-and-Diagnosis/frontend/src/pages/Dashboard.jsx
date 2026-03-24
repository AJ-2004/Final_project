import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, Grid, Paper, Button, Card, CardContent, Divider, Chip } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import AssessmentIcon from '@mui/icons-material/Assessment';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
import HistoryIcon from '@mui/icons-material/History';

import axios from 'axios';

const Dashboard = () => {
    const navigate = useNavigate();
    const [screeningDone, setScreeningDone] = useState(false);
    const [riskLevel, setRiskLevel] = useState('Low Risk');

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) return;

                const response = await axios.get(`${import.meta.env.VITE_API_URL}/users/history`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });

                if (response.data && response.data.length > 0) {
                    const latest = response.data[response.data.length - 1];
                    setScreeningDone(true);
                    setRiskLevel(latest.risk_level);
                    localStorage.setItem('screening_done', 'true');
                    localStorage.setItem('riskLevel', latest.risk_level);
                } else {
                    setScreeningDone(false);
                    localStorage.removeItem('screening_done');
                    localStorage.removeItem('riskLevel');
                }
            } catch (error) {
                console.error('Failed to fetch assessment history:', error);
                const done = localStorage.getItem('screening_done');
                const risk = localStorage.getItem('riskLevel');
                if (done === 'true') {
                    setScreeningDone(true);
                }
                if (risk) {
                    setRiskLevel(risk);
                }
            }
        };

        fetchHistory();
    }, [navigate]);

    return (
        <Container maxWidth="md" sx={{ py: 8 }}>
            <Typography variant="h3" align="center" gutterBottom color="primary" sx={{ fontWeight: 800, mb: 2 }}>
                Choose Your Activity
            </Typography>
            <Typography variant="h6" align="center" color="text.secondary" sx={{ mb: 8, fontWeight: 400 }}>
                {screeningDone ? "Review your progress and continue your journey." : "Select an option below to begin your journey."}
            </Typography>

            {screeningDone ? (
                <Box sx={{ mt: 2 }}>
                    <Paper elevation={4} sx={{ p: { xs: 3, md: 5 }, borderRadius: 4, mb: 6, bgcolor: '#ffffff' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                            <HistoryIcon sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                            <Typography variant="h4" sx={{ fontWeight: 700, color: '#333' }}>Screening History</Typography>
                        </Box>
                        <Divider sx={{ mb: 4 }} />
                        
                        <Grid container spacing={4}>
                            <Grid item xs={12} md={6}>
                                <Card variant="outlined" sx={{ borderRadius: 3, border: '2px solid #e0e0e0', p: 1, height: '100%', display: 'flex', flexDirection: 'column' }}>
                                    <CardContent sx={{ flexGrow: 1 }}>
                                        <Typography color="text.secondary" gutterBottom sx={{ fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1 }}>
                                            Latest Analysis Result
                                        </Typography>
                                        <Typography variant="h5" component="div" sx={{ fontWeight: 'bold', mb: 2, mt: 2 }}>
                                            Overall Risk Level
                                        </Typography>
                                        <Chip 
                                            label={riskLevel} 
                                            color={riskLevel === 'Low Risk' ? 'success' : riskLevel === 'High Risk' ? 'error' : 'warning'} 
                                            sx={{ fontSize: '1.2rem', py: 2.5, px: 2, fontWeight: 'bold', borderRadius: 2 }} 
                                        />
                                        <Typography variant="body1" sx={{ mt: 3, color: 'text.secondary' }}>
                                            Based on your performance across handwriting, reading, and eye-tracking tasks.
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                            <Grid item xs={12} md={6}>
                                <Card variant="outlined" sx={{ borderRadius: 3, border: '2px solid #e0e0e0', p: 1, height: '100%', display: 'flex', flexDirection: 'column', bgcolor: '#f8f9fa' }}>
                                    <CardContent sx={{ flexGrow: 1 }}>
                                        <Typography color="primary.main" gutterBottom sx={{ fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1 }}>
                                            Recommendations
                                        </Typography>
                                        <Typography variant="body1" sx={{ mt: 2, mb: 2, fontSize: '1.1rem', color: '#444' }}>
                                            Based on your latest results, we recommend continuing with the <strong>Diagnosis Games</strong>. They are specifically tailored to your risk level to further analyze your cognitive patterns and adapt the difficulty automatically.
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                            You can also retake the screening at any time to update your risk profile and see if there are any changes.
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        </Grid>
                    </Paper>

                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, justifyContent: 'center' }}>
                        <Button
                            variant="outlined"
                            color="primary"
                            size="large"
                            startIcon={<AssessmentIcon />}
                            onClick={() => navigate('/upload-handwriting')}
                            sx={{ px: 4, py: 2, fontSize: '1.1rem', borderRadius: 8, textTransform: 'none', fontWeight: 600, borderWidth: 2, '&:hover': { borderWidth: 2 } }}
                        >
                            Start Screening Again
                        </Button>
                        <Button
                            variant="contained"
                            color="secondary"
                            size="large"
                            startIcon={<SportsEsportsIcon />}
                            onClick={() => navigate('/games/memory', { state: { riskLevel } })}
                            sx={{ color: 'white', px: 5, py: 2, fontSize: '1.1rem', borderRadius: 8, textTransform: 'none', fontWeight: 600, boxShadow: 4 }}
                        >
                            Start Gaming
                        </Button>
                    </Box>
                </Box>
            ) : (
                <Grid container spacing={6} justifyContent="center" alignItems="stretch">
                    <Grid item xs={12} md={6}>
                        <Paper
                            elevation={4}
                            sx={{
                            p: 6,
                            textAlign: 'center',
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: 4,
                            transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
                            '&:hover': {
                                transform: 'translateY(-10px)',
                                boxShadow: 12
                            }
                        }}
                    >
                        <AssessmentIcon sx={{ fontSize: 90, color: 'primary.main', mb: 3 }} />
                        <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>Screening</Typography>
                        <Typography variant="body1" color="text.secondary" sx={{ mb: 5, flexGrow: 1, fontSize: '1.1rem', px: 2 }}>
                            Take the comprehensive multimodal screening test involving handwriting, reading fluency, and eye-tracking analysis.
                        </Typography>
                        <Button
                            variant="contained"
                            size="large"
                            onClick={() => navigate('/upload-handwriting')}
                            sx={{ color: 'white', px: 6, py: 1.5, fontSize: '1.1rem', borderRadius: 8, textTransform: 'none', fontWeight: 600 }}
                        >
                            Start Screening
                        </Button>
                    </Paper>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Paper
                        elevation={4}
                        sx={{
                            p: 6,
                            textAlign: 'center',
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: 4,
                            opacity: screeningDone ? 1 : 0.65,
                            transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
                            '&:hover': screeningDone ? {
                                transform: 'translateY(-10px)',
                                boxShadow: 12
                            } : {}
                        }}
                    >
                        <SportsEsportsIcon sx={{ fontSize: 90, color: screeningDone ? 'secondary.main' : 'text.disabled', mb: 3 }} />
                        <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>Diagnosis Games</Typography>
                        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, flexGrow: 1, fontSize: '1.1rem', px: 2 }}>
                            Play engaging, interactive games designed to deeply diagnose and map your cognitive learning patterns.
                            {!screeningDone && (
                                <span style={{ display: 'block', marginTop: '16px', color: '#d32f2f', fontWeight: 'bold' }}>
                                    ⚠️ Requires completing the Screening first
                                </span>
                            )}
                        </Typography>
                        <Button
                            variant="contained"
                            color="secondary"
                            size="large"
                            disabled={!screeningDone}
                            onClick={() => navigate('/games/memory', { state: { riskLevel } })}
                            sx={{ color: 'white', px: 6, py: 1.5, fontSize: '1.1rem', borderRadius: 8, textTransform: 'none', fontWeight: 600 }}
                        >
                            Play Games
                        </Button>
                    </Paper>
                </Grid>
            </Grid>
            )}
        </Container>
    );
};

export default Dashboard;
