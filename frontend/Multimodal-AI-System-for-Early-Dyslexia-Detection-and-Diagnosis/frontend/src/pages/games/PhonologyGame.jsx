import React, { useState } from 'react';
import { Container, Typography, Box, Dialog, DialogTitle, DialogContent, DialogActions, Button, IconButton } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { InstructionBox, OptionButton, GameProgressBar } from '../../components/games/GameComponents';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';

const RISK_LEVELS = {
    'Low Risk': [
        { id: 1, word: "Philosophy", options: ["Phylosophy", "Philosophy", "Filosophy"] },
        { id: 2, word: "Psychology", options: ["Psychology", "Sychology", "Psicology"] },
        { id: 3, word: "Architecture", options: ["Arcitecture", "Architecture", "Architechture"] },
        { id: 4, word: "Chronological", options: ["Chronological", "Kronological", "Chronlogicel"] },
        { id: 5, word: "Symphony", options: ["Simphony", "Symphony", "Symfoni"] }
    ],
    'Moderate Risk': [
        { id: 1, word: "Elephant", options: ["Elephant", "Elefant", "Elepant"] },
        { id: 2, word: "Telephone", options: ["Telafoon", "Telephone", "Telefone"] },
        { id: 3, word: "Kitchen", options: ["Kichen", "Citchen", "Kitchen"] },
        { id: 4, word: "Mountain", options: ["Moutain", "Mountan", "Mountain"] },
        { id: 5, word: "Adventure", options: ["Adventure", "Advanture", "Advencher"] }
    ],
    'High Risk': [
        { id: 1, word: "Cat", options: ["Cat", "Kat", "Cet"] },
        { id: 2, word: "Dog", options: ["Dog", "Dorg", "Dag"] },
        { id: 3, word: "Sun", options: ["Sun", "Son", "San"] },
        { id: 4, word: "Book", options: ["Bok", "Book", "Buke"] },
        { id: 5, word: "Tree", options: ["Tree", "Chree", "Trey"] }
    ]
};

const PhonologyGame = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const riskLevel = location.state?.riskLevel || 'Low Risk';
    const previousScores = location.state?.scores || {};
    const LEVELS = RISK_LEVELS[riskLevel] || RISK_LEVELS['Low Risk'];
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isCorrect, setIsCorrect] = useState(null);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);

    const currentLevel = LEVELS[currentIndex];

    const playAudio = () => {
        const utterance = new SpeechSynthesisUtterance(currentLevel.word);
        utterance.rate = 0.8; // Slightly slower for clarity
        window.speechSynthesis.speak(utterance);
    };

    const handleOptionClick = (option) => {
        if (selectedOption) return;

        setSelectedOption(option);
        const correct = option === currentLevel.word;
        setIsCorrect(correct);

        if (correct) setScore(score + 1);

        setTimeout(() => {
            if (currentIndex < LEVELS.length - 1) {
                setCurrentIndex(currentIndex + 1);
                setSelectedOption(null);
                setIsCorrect(null);
                // Auto-play next word slightly delayed? Optional. Better let user click play.
            } else {
                setShowResult(true);
            }
        }, 1500);
    };

    return (
        <Container maxWidth="sm" sx={{ py: 6 }}>
            <Typography variant="h3" align="center" gutterBottom color="primary.main" sx={{ fontWeight: 'bold' }}>
                Sound Match
            </Typography>

            <InstructionBox
                title="Listen and Match"
                instructions="Click the speaker to hear the word, then select the matching word below."
            />

            <GameProgressBar current={currentIndex} total={LEVELS.length} />

            <Box sx={{ display: 'flex', justifyContent: 'center', my: 6 }}>
                <IconButton
                    onClick={playAudio}
                    sx={{
                        bgcolor: 'secondary.main',
                        color: 'white',
                        width: 100,
                        height: 100,
                        '&:hover': { bgcolor: 'secondary.dark' },
                        boxShadow: '0px 8px 24px rgba(0,0,0,0.1)'
                    }}
                >
                    <VolumeUpIcon sx={{ fontSize: 50 }} />
                </IconButton>
            </Box>

            <Box>
                {currentLevel.options.map((option, idx) => (
                    <OptionButton
                        key={idx}
                        onClick={() => handleOptionClick(option)}
                        selected={selectedOption === option}
                        isCorrect={selectedOption === option && isCorrect}
                        isWrong={selectedOption === option && !isCorrect}
                        disabled={!!selectedOption}
                    >
                        {option}
                    </OptionButton>
                ))}
            </Box>

            {/* Success Dialog */}
            <Dialog open={showResult} maxWidth="xs" fullWidth>
                <DialogTitle sx={{ textAlign: 'center' }}>Well Done!</DialogTitle>
                <DialogContent sx={{ textAlign: 'center' }}>
                    <Typography variant="h2">🎧</Typography>
                    <Typography variant="h5" sx={{ mt: 2 }}>Score: {score} / {LEVELS.length}</Typography>
                    <Typography variant="body1" color="text.secondary">You've completed all games!</Typography>
                </DialogContent>
                <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
                    <Button
                        variant="contained"
                        size="large"
                        onClick={() => navigate('/games/diagnosis', { 
                            state: { 
                                riskLevel,
                                scores: { 
                                    ...previousScores, 
                                    phonology: { score, total: LEVELS.length } 
                                } 
                            } 
                        })}
                        sx={{ px: 4, borderRadius: 20 }}
                    >
                        See Final Result
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default PhonologyGame;
