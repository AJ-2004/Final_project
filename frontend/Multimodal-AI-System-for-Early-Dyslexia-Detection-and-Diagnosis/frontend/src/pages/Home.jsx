import React from 'react';
import { Container, Typography, Box, Button, Paper, Stepper, Step, StepLabel } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import RecordVoiceOverIcon from '@mui/icons-material/RecordVoiceOver';
import AssessmentIcon from '@mui/icons-material/Assessment';
import { useAuth } from '../context/AuthContext';

const StepCard = ({ icon, title, description }) => (
    <Paper
        elevation={2}
        sx={{
            p: 5,
            height: '100%',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            borderRadius: 4,
            transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
            '&:hover': {
                transform: 'translateY(-10px)',
                boxShadow: 8
            }
        }}
    >
        <Box sx={{ color: 'primary.main', mb: 3 }}>
            {icon}
        </Box>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>{title}</Typography>
        <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem', lineHeight: 1.6 }}>{description}</Typography>
    </Paper>
);

const Home = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    // Force logout on Home visit to ensure the "Start Screening" flow 
    // always demonstrates the Login requirement as requested.
    React.useEffect(() => {
        logout();
    }, []);

    const handleStartScreening = () => {
        // Since we logout on mount, this will always trigger the login flow
        navigate('/login', { state: { from: { pathname: '/dashboard' } } });
    };

    return (
        <Container maxWidth="lg" sx={{ py: 8 }}>
            <Box sx={{ textAlign: 'center', mb: 8 }}>
                <Typography variant="h1" gutterBottom color="primary">
                    DysDiTect
                </Typography>
                <Typography variant="h4" color="text.secondary" sx={{ mb: 4, fontWeight: 400 }}>
                    AI-based early screening using handwriting, speech, and eye movement
                </Typography>

                <Box sx={{ mt: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                    <Button
                        variant="contained"
                        size="large"
                        onClick={handleStartScreening}
                        sx={{
                            px: 6,
                            py: 2,
                            borderRadius: 50,
                            fontSize: '1.25rem',
                            color: 'white'
                        }}
                    >
                        Start Screening
                    </Button>


                </Box>

                <Typography variant="body2" sx={{ mt: 3, opacity: 0.7 }}>
                    Disclaimer: This tool is for educational screening only, not a medical diagnosis.
                </Typography>
            </Box>

            <Box sx={{ mt: 8, mb: 12 }}>
                <Typography variant="h3" align="center" sx={{ mb: 6, fontWeight: 700 }}>How It Works</Typography>

                <Stepper alternativeLabel sx={{ mt: 4 }}>
                    <Step active>
                        <StepLabel StepIconComponent={() => <UploadFileIcon sx={{ fontSize: 40, color: 'primary.main' }} />}>
                            <Typography variant="h6" sx={{ fontWeight: 600, mt: 1 }}>Step 1: Handwriting</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mt: 1, maxWidth: 250, mx: 'auto' }}>
                                Upload an image of your handwritten text for AI pattern analysis.
                            </Typography>
                        </StepLabel>
                    </Step>
                    <Step active>
                        <StepLabel StepIconComponent={() => <RecordVoiceOverIcon sx={{ fontSize: 40, color: 'primary.main' }} />}>
                            <Typography variant="h6" sx={{ fontWeight: 600, mt: 1 }}>Step 2: Reading & Vision</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mt: 1, maxWidth: 250, mx: 'auto' }}>
                                Read a short text aloud while our system tracks audio and eye movement.
                            </Typography>
                        </StepLabel>
                    </Step>
                    <Step active>
                        <StepLabel StepIconComponent={() => <AssessmentIcon sx={{ fontSize: 40, color: 'primary.main' }} />}>
                            <Typography variant="h6" sx={{ fontWeight: 600, mt: 1 }}>Step 3: Results</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mt: 1, maxWidth: 250, mx: 'auto' }}>
                                Receive an instant screening report with risk analysis and insights.
                            </Typography>
                        </StepLabel>
                    </Step>
                </Stepper>
            </Box>
        </Container>
    );
};

export default Home;
