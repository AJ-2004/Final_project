import React from 'react';
import { Container, Typography, Box, Paper, Grid, Button } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';

const ScoreCard = ({ title, score, total, color }) => {
    const percentage = (score / total) * 100;
    return (
        <Paper
            elevation={0}
            sx={{
                p: 3,
                borderRadius: 4,
                bgcolor: `${color}.light`,
                color: `${color}.dark`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                height: '100%'
            }}
        >
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>{title}</Typography>
            <Typography variant="h3" sx={{ fontWeight: 800 }}>{Math.round(percentage)}%</Typography>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>Score: {score}/{total}</Typography>
        </Paper>
    );
};

const DiagnosisSummary = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const riskLevel = location.state?.riskLevel || 'Low Risk';
    const passedScores = location.state?.scores;

    // Use actual scores from games, or fallback to mock data
    const results = passedScores || {
        memory: { score: 5, total: 6 },
        spelling: { score: 3, total: 5 },
        phonology: { score: 4, total: 5 }
    };

    return (
        <Container maxWidth="md" sx={{ py: 8 }}>
            <Box sx={{ textAlign: 'center', mb: 6 }}>
                <Typography variant="h3" color="primary" gutterBottom sx={{ fontWeight: 'bold' }}>
                    Diagnosis Summary
                </Typography>
                <Typography variant="body1" sx={{ fontSize: '1.2rem', color: 'text.secondary' }}>
                    Here is an overview of the cognitive skills assessment.
                </Typography>
            </Box>

            <Grid container spacing={4} sx={{ mb: 6 }}>
                <Grid item xs={12} md={4}>
                    <ScoreCard
                        title="Visual Memory"
                        score={results.memory.score}
                        total={results.memory.total}
                        color="info" // Blue
                    />
                </Grid>
                <Grid item xs={12} md={4}>
                    <ScoreCard
                        title="Spelling"
                        score={results.spelling.score}
                        total={results.spelling.total}
                        color="warning" // Orange
                    />
                </Grid>
                <Grid item xs={12} md={4}>
                    <ScoreCard
                        title="Phonology"
                        score={results.phonology.score}
                        total={results.phonology.total}
                        color="success" // Green
                    />
                </Grid>
            </Grid>

            <Paper sx={{ p: 4, borderRadius: 4, bgcolor: '#FAFAFA', mb: 6 }}>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>Performance Insight</Typography>
                <Typography variant="body1" sx={{ fontSize: '1.1rem', lineHeight: 1.6 }}>
                    Based on the initial screening which resulted in <strong>{riskLevel}</strong>, the games were adapted to match the appropriate difficulty level.
                    The exercises completed provide tailored cognitive reinforcement to address these specific processing needs.
                </Typography>
            </Paper>

            <Box sx={{ textAlign: 'center' }}>
                <Button
                    variant="contained"
                    size="large"
                    startIcon={<HomeIcon />}
                    onClick={() => navigate('/')}
                    sx={{ px: 4, py: 1.5, borderRadius: 10, fontSize: '1.1rem', color: 'white' }}
                >
                    Back to Home
                </Button>
            </Box>

        </Container>
    );
};

export default DiagnosisSummary;
