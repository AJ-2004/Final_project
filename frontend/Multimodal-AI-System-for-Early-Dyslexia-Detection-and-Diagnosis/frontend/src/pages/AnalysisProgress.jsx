import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, LinearProgress, CircularProgress, Paper } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';

const messages = [
    "Structuring handwriting images...",
    "Analyzing stroke patterns and spacing...",
    "Processing reading audio for fluency...",
    "Detecting hesitations and phonetic errors...",
    "Mapping eye gaze coordinates...",
    "Correlating multimodal data...",
    "Finalizing screening report..."
];

const AnalysisProgress = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
    const [progress, setProgress] = useState(0);

// In AnalysisProgress.jsx: we update the timer to make an API call
    useEffect(() => {
        const totalTime = 7000; // 7 seconds simulation
        const intervalTime = totalTime / 100;

        // Progress bar
        const timer = setInterval(() => {
            setProgress((oldProgress) => {
                if (oldProgress >= 100) {
                    clearInterval(timer);
                    return 100;
                }
                return oldProgress + 1;
            });
        }, intervalTime);

        // Message cycling
        const messageInterval = setInterval(() => {
            setCurrentMessageIndex((prev) => (prev + 1) % messages.length);
        }, 1000);

        // Simulate analysis process waiting time
        setTimeout(() => {
            navigate('/results', { 
                state: { backendResult: location.state?.readingResponse }
            });
        }, totalTime);

        return () => {
            clearInterval(timer);
            clearInterval(messageInterval);
        };
    }, [navigate]);

    return (
        <Container maxWidth="sm" sx={{ py: 12, textAlign: 'center' }}>
            <Paper elevation={0} sx={{ p: 6, borderRadius: 8 }}>
                <Box sx={{ position: 'relative', display: 'inline-flex', mb: 4 }}>
                    <CircularProgress size={80} thickness={4} />
                    <Box
                        sx={{
                            top: 0,
                            left: 0,
                            bottom: 0,
                            right: 0,
                            position: 'absolute',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <Typography variant="caption" component="div" color="text.secondary" sx={{ fontSize: '1.2rem' }}>
                            {Math.round(progress)}%
                        </Typography>
                    </Box>
                </Box>

                <Typography variant="h4" gutterBottom>Analyzing Inputs</Typography>

                <Box sx={{ height: 60, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <motion.div
                        key={currentMessageIndex}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Typography variant="body1" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                            {messages[currentMessageIndex]}
                        </Typography>
                    </motion.div>
                </Box>

                <Box sx={{ width: '100%', mt: 4 }}>
                    <LinearProgress variant="determinate" value={progress} sx={{ height: 10, borderRadius: 5 }} />
                </Box>
            </Paper>
        </Container>
    );
};

export default AnalysisProgress;