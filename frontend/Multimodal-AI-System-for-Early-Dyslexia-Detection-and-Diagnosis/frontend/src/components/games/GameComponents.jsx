import React from 'react';
import { Box, Typography, Paper, Button } from '@mui/material';
import { motion } from 'framer-motion';

// Instruction Box
export const InstructionBox = ({ title, instructions }) => (
    <Paper elevation={0} sx={{ p: 3, mb: 4, bgcolor: '#FFFBE6', borderRadius: 4, border: '2px solid #F0F0F0' }}>
        <Typography variant="h5" color="primary" sx={{ fontWeight: 700, mb: 1 }}>
            {title}
        </Typography>
        <Typography variant="body1" sx={{ fontSize: '1.2rem' }}>
            {instructions}
        </Typography>
    </Paper>
);

// Option Button (Large, interactive)
export const OptionButton = ({ children, onClick, selected, isCorrect, isWrong, disabled }) => {
    let bgcolor = 'background.paper';
    let borderColor = '#e0e0e0';
    let textColor = 'text.primary';

    if (selected) {
        bgcolor = '#E3F2FD';
        borderColor = '#2D9CDB';
    }
    if (isCorrect) {
        bgcolor = '#E8F5E9';
        borderColor = '#4CAF50';
        textColor = '#2E7D32';
    }
    if (isWrong) {
        bgcolor = '#FFEBEE';
        borderColor = '#F44336';
        textColor = '#C62828';
    }

    return (
        <motion.div whileHover={!disabled ? { scale: 1.02 } : {}} whileTap={!disabled ? { scale: 0.98 } : {}}>
            <Paper
                onClick={!disabled ? onClick : undefined}
                elevation={0}
                sx={{
                    p: 3,
                    mb: 2,
                    cursor: disabled ? 'default' : 'pointer',
                    borderRadius: 4,
                    border: '3px solid',
                    borderColor: borderColor,
                    bgcolor: bgcolor,
                    textAlign: 'center',
                    transition: 'all 0.3s ease'
                }}
            >
                <Typography variant="h5" sx={{ fontWeight: 600, color: textColor }}>
                    {children}
                </Typography>
            </Paper>
        </motion.div>
    );
};

// Top Bar Stats (Timer & Score)
export const GameStatsBar = ({ timer, score, total }) => (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Paper sx={{ px: 3, py: 1, borderRadius: 20, bgcolor: '#E3F2FD', display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="h6" color="primary" sx={{ fontWeight: 700 }}>
                ⏱ {timer}s
            </Typography>
        </Paper>
        <Paper sx={{ px: 3, py: 1, borderRadius: 20, bgcolor: '#E8F5E9', display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="h6" color="success.main" sx={{ fontWeight: 700 }}>
                ★ {score} / {total}
            </Typography>
        </Paper>
    </Box>
);

// Progress Bar
export const GameProgressBar = ({ current, total }) => (
    <Box sx={{ width: '100%', bgcolor: '#eee', borderRadius: 4, height: 10, mb: 4, overflow: 'hidden' }}>
        <Box
            sx={{
                width: `${(current / total) * 100}%`,
                bgcolor: 'primary.main',
                height: '100%',
                transition: 'width 0.5s ease'
            }}
        />
    </Box>
);
