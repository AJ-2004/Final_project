import React, { useState, useEffect } from 'react';
import { Container, Grid, Paper, Typography, Button, Box, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { InstructionBox, GameStatsBar } from '../../components/games/GameComponents';
import { motion } from 'framer-motion';

// Card Icons (Emojis for simplicity and accessibility)
const CARD_ICONS = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];

const VisualMemoryGame = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const riskLevel = location.state?.riskLevel || 'Low Risk';
    const [cards, setCards] = useState([]);
    const [flipped, setFlipped] = useState([]);
    const [solved, setSolved] = useState([]);
    const [moves, setMoves] = useState(0);
    const [timer, setTimer] = useState(0);
    const [gameStarted, setGameStarted] = useState(false);
    const [showAll, setShowAll] = useState(true);
    const [showSuccess, setShowSuccess] = useState(false);
    const [previewCountdown, setPreviewCountdown] = useState(5);

    // Initialize Game
    useEffect(() => {
        initializeGame();
        return () => {
            // Cleanup timeouts if needed (handled by state checks usually, but good practice)
        };
    }, []);

    // Preview Countdown Effect
    useEffect(() => {
        let interval;
        if (showAll && previewCountdown > 0) {
            interval = setInterval(() => {
                setPreviewCountdown((prev) => prev - 1);
            }, 1000);
        } else if (showAll && previewCountdown === 0) {
            setShowAll(false);
            setGameStarted(true);
        }
        return () => clearInterval(interval);
    }, [showAll, previewCountdown]);

    const initializeGame = () => {
        let pairsCount = 8;
        let previewTime = 3;
        if (riskLevel === 'High Risk') {
            pairsCount = 4;
            previewTime = 8;
        } else if (riskLevel === 'Moderate Risk') {
            pairsCount = 6;
            previewTime = 5;
        }

        const selectedIcons = CARD_ICONS.slice(0, pairsCount);
        const shuffledCards = [...selectedIcons, ...selectedIcons]
            .sort(() => Math.random() - 0.5)
            .map((icon, index) => ({ id: index, icon }));

        setCards(shuffledCards);
        setFlipped([]);
        setSolved([]);
        setMoves(0);
        setTimer(0);
        setShowAll(true);
        setGameStarted(false);
        setPreviewCountdown(previewTime);
    };

    // Game Timer
    useEffect(() => {
        let interval;
        if (gameStarted && !showSuccess) {
            interval = setInterval(() => {
                setTimer((prev) => prev + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [gameStarted, showSuccess]);

    const handleCardClick = (id) => {
        if (showAll || flipped.length === 2 || flipped.includes(id) || solved.includes(id)) return;

        const newFlipped = [...flipped, id];
        setFlipped(newFlipped);

        if (newFlipped.length === 2) {
            setMoves(moves + 1);
            const [firstId, secondId] = newFlipped;
            if (cards[firstId].icon === cards[secondId].icon) {
                setSolved([...solved, firstId, secondId]);
                setFlipped([]);
                if (solved.length + 2 === cards.length) {
                    setShowSuccess(true);
                }
            } else {
                setTimeout(() => setFlipped([]), 1000);
            }
        }
    };

    return (
        <Container maxWidth="md" sx={{ py: 6 }}>
            <Typography variant="h3" align="center" gutterBottom color="primary.main" sx={{ fontWeight: 'bold' }}>
                Memory Match
            </Typography>

            <InstructionBox
                title="Instructions"
                instructions={showAll
                    ? `Memorize these cards! Starting in ${previewCountdown}...`
                    : "Find all matching pairs! Click cards to flip them."}
            />

            <GameStatsBar timer={timer} score={solved.length / 2} total={cards.length / 2} />

            <Grid container spacing={2} justifyContent="center" sx={{ maxWidth: 800, mx: 'auto' }}>
                {cards.map((card) => (
                    <Grid item xs={3} sm={3} md={3} key={card.id}>
                        <motion.div
                            whileHover={!showAll && !solved.includes(card.id) ? { scale: 1.05 } : {}}
                            whileTap={!showAll && !solved.includes(card.id) ? { scale: 0.95 } : {}}
                            style={{ height: '100%' }}
                        >
                            <Paper
                                onClick={() => handleCardClick(card.id)}
                                elevation={4}
                                sx={{
                                    width: '100%',
                                    aspectRatio: '1 / 1',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: { xs: '2rem', sm: '3rem', md: '4rem' },
                                    cursor: (showAll || solved.includes(card.id)) ? 'default' : 'pointer',
                                    borderRadius: 4,
                                    border: '3px solid',
                                    borderColor: (showAll || flipped.includes(card.id) || solved.includes(card.id)) ? 'transparent' : 'primary.dark',
                                    bgcolor: (showAll || flipped.includes(card.id) || solved.includes(card.id)) ? 'white' : 'primary.main',
                                    transition: 'all 0.3s ease',
                                    opacity: solved.includes(card.id) ? 0.6 : 1,
                                    boxShadow: (showAll || flipped.includes(card.id) || solved.includes(card.id)) ? 2 : 6,
                                }}
                            >
                                {(showAll || flipped.includes(card.id) || solved.includes(card.id)) ? (
                                    <span style={{ lineHeight: 1 }}>{card.icon}</span>
                                ) : (
                                    <span style={{ color: 'white', fontWeight: 'bold', lineHeight: 1 }}>?</span>
                                )}
                            </Paper>
                        </motion.div>
                    </Grid>
                ))}
            </Grid>

            {/* Success Dialog */}
            <Dialog open={showSuccess} maxWidth="xs" fullWidth>
                <DialogTitle sx={{ textAlign: 'center', fontSize: '2rem' }}>🎉 Well Done!</DialogTitle>
                <DialogContent sx={{ textAlign: 'center' }}>
                    <Typography variant="h6">You found all pairs!</Typography>
                    <Typography variant="body1" sx={{ mt: 2 }}>Time: {timer} seconds</Typography>
                    <Typography variant="body1">Mistakes: {Math.max(0, moves - (cards.length / 2))}</Typography>
                </DialogContent>
                <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
                    <Button
                        variant="contained"
                        size="large"
                        onClick={() => navigate('/games/spelling', { 
                            state: { 
                                riskLevel, 
                                scores: { 
                                    memory: { score: solved.length / 2, total: cards.length / 2 } 
                                } 
                            } 
                        })}
                        sx={{ px: 4, borderRadius: 20 }}
                    >
                        Next Game
                    </Button>
                </DialogActions>
            </Dialog>

        </Container>
    );
};

export default VisualMemoryGame;
