import React, { useEffect } from 'react';
import { Container, Typography, Box, Paper, Button, Grid, Chip } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import DownloadIcon from '@mui/icons-material/Download';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';
import RefreshIcon from '@mui/icons-material/Refresh';
import { motion } from 'framer-motion';

// Mock result data 
// In real app, this would come from state/context/API
const mockResult = {
    riskLevel: 'High Risk',
    confidence: 87,
    details: {
        handwriting: 'Irregular spacing and inconsistent sizing detected.',
        reading: 'Significant hesitation and phonetic substitution errors.',
        eyeTracking: 'Non-linear saccades observed during reading.',
    }
};

const Results = () => {
    const navigate = useNavigate();

    const location = useLocation();
    const backendData = location.state?.backendResult || location.state?.readingResponse;
    
    const result = backendData ? {
        riskLevel: backendData.risk_level,
        confidence: Math.round(backendData.probability * 100),
        details: {
            handwriting: backendData.behaviour_findings?.handwriting,
            reading: backendData.behaviour_findings?.reading,
            eyeTracking: backendData.behaviour_findings?.eyeTracking,
        }
    } : mockResult;

    useEffect(() => {
        localStorage.setItem('screening_done', 'true');
        localStorage.setItem('riskLevel', result.riskLevel);
        localStorage.setItem('riskConfidence', result.confidence);
    }, [result]);

    const getRiskColor = (level) => {
        switch (level) {
            case 'High Risk': return 'error';
            case 'Moderate Risk': return 'warning';
            default: return 'success'; // Low Risk
        }
    };

    const riskColor = getRiskColor(result.riskLevel);
    const Icon = result.riskLevel === 'Low Risk' ? CheckCircleIcon : WarningIcon;

    const handleDownloadReport = () => {
        axios.post(`${import.meta.env.VITE_API_URL}/generate-report`, {
            features: Array(30).fill(0)
        }, { responseType: 'blob' })
        .then((response) => {
            const file = new Blob([response.data], { type: 'application/pdf' });
            const fileURL = URL.createObjectURL(file);
            window.open(fileURL);
        })
        .catch((err) => {
            console.error("Failed to download report", err);
            alert("Report download failed. Please try again.");
        });
    };

    return (
        <Container maxWidth="md" sx={{ py: 8 }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
            >
                <Paper
                    elevation={0}
                    sx={{
                        p: 6,
                        textAlign: 'center',
                        borderRadius: 4,
                        border: '1px solid #eee',
                        background: 'linear-gradient(135deg, #ffffff 0%, #f9fbfd 100%)'
                    }}
                >
                    <Typography variant="h3" gutterBottom sx={{ fontWeight: 700 }}>Screening Result</Typography>

                    <Box sx={{ my: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <Icon color={riskColor} sx={{ fontSize: 80, mb: 2 }} />
                        <Typography variant="h2" color={`${riskColor}.main`} sx={{ fontWeight: 800 }}>
                            {result.riskLevel}
                        </Typography>
                        <Chip label={`Confidence Score: ${result.confidence}%`} variant="outlined" sx={{ mt: 1, fontSize: '1rem', px: 2 }} />
                    </Box>

                    <Typography variant="body1" sx={{ maxWidth: 600, mx: 'auto', mb: 4, fontSize: '1.2rem' }}>
                        The system analyzed handwriting features, reading fluency, and eye movement patterns.
                        Based on the multimodal analysis, there are indicators suggesting a {result.riskLevel.toLowerCase()} of dyslexia.
                    </Typography>

                    <Box sx={{ textAlign: 'left', bgcolor: '#F5F5F5', p: 3, borderRadius: 2, mb: 4 }}>
                        <Typography variant="h6" gutterBottom>Detailed Findings:</Typography>
                        <ul>
                            <li><Typography variant="body1"><strong>Handwriting:</strong> {result.details.handwriting}</Typography></li>
                            <li><Typography variant="body1"><strong>Reading:</strong> {result.details.reading}</Typography></li>
                            <li><Typography variant="body1"><strong>Eye Movement:</strong> {result.details.eyeTracking}</Typography></li>
                        </ul>
                    </Box>

                    <Grid container spacing={2} justifyContent="center">
                        <Grid item>
                            <Button
                                variant="outlined"
                                startIcon={<DownloadIcon />}
                                size="large"
                                onClick={handleDownloadReport}
                            >
                                Download Report (PDF)
                            </Button>
                        </Grid>
                        <Grid item>
                            <Button
                                variant="contained"
                                startIcon={<RefreshIcon />}
                                size="large"
                                onClick={() => navigate('/upload-handwriting')}
                                sx={{ color: 'white' }}
                            >
                                Start New Screening
                            </Button>
                        </Grid>
                        <Grid item>
                            <Button
                                variant="contained"
                                color="secondary"
                                size="large"
                                onClick={() => navigate('/games/memory', { state: { riskLevel: result.riskLevel } })}
                                sx={{ color: 'white' }}
                            >
                                Start Diagnosis Games
                            </Button>
                        </Grid>
                    </Grid>

                </Paper>
            </motion.div>
        </Container>
    );
};

export default Results;
