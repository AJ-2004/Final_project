import React, { useState } from 'react';
import { Container, Typography, Box, Dialog, DialogTitle, DialogContent, DialogActions, Button } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { InstructionBox, OptionButton, GameProgressBar } from '../../components/games/GameComponents';

const RISK_QUESTIONS = {
    'Low Risk': [
        { id: 1, misspelled: "Enviroment", options: ["Environment", "Environmant", "Envaironment", "Inviornment"], correct: "Environment" },
        { id: 2, misspelled: "Neccesary", options: ["Nocesary", "Necessary", "Neccsary", "Necassary"], correct: "Necessary" },
        { id: 3, misspelled: "Recieve", options: ["Receive", "Riceive", "Reciem", "Receigen"], correct: "Receive" },
        { id: 4, misspelled: "Seperate", options: ["Seperat", "Saperate", "Separate", "Seprate"], correct: "Separate" },
        { id: 5, misspelled: "Ocurred", options: ["Occurred", "Ocured", "Occured", "Ocurred"], correct: "Occurred" }
    ],
    'Moderate Risk': [
        { id: 1, misspelled: "Bycycle", options: ["Bycycle", "Bicicle", "Bicycle", "Bycicle"], correct: "Bicycle" },
        { id: 2, misspelled: "Tommorow", options: ["Tomorrow", "Tommorow", "Tomorow", "Tommorrow"], correct: "Tomorrow" },
        { id: 3, misspelled: "Wierd", options: ["Wierd", "Weird", "Weard", "Wherd"], correct: "Weird" },
        { id: 4, misspelled: "Definitly", options: ["Definately", "Definitely", "Definitly", "Defenitely"], correct: "Definitely" },
        { id: 5, misspelled: "Acommodate", options: ["Accommodate", "Acommodate", "Accomodate", "Accomadate"], correct: "Accommodate" }
    ],
    'High Risk': [
        { id: 1, misspelled: "Kat", options: ["Cat", "Kat", "Cet", "Cot"], correct: "Cat" },
        { id: 2, misspelled: "Dorg", options: ["Dog", "Dorg", "Dag", "Dug"], correct: "Dog" },
        { id: 3, misspelled: "Birb", options: ["Bird", "Birb", "Berd", "Burd"], correct: "Bird" },
        { id: 4, misspelled: "Watar", options: ["Watar", "Water", "Woter", "Whater"], correct: "Water" },
        { id: 5, misspelled: "Apel", options: ["Appel", "Apple", "Apel", "Aple"], correct: "Apple" }
    ]
};

const SpellingGame = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const riskLevel = location.state?.riskLevel || 'Low Risk';
    const previousScores = location.state?.scores || {};
    const QUESTIONS = RISK_QUESTIONS[riskLevel] || RISK_QUESTIONS['Low Risk'];
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isCorrect, setIsCorrect] = useState(null);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);

    const currentQuestion = QUESTIONS[currentIndex];

    const handleOptionClick = (option) => {
        if (selectedOption) return; // Prevent double click

        setSelectedOption(option);
        const correct = option === currentQuestion.correct;
        setIsCorrect(correct);

        if (correct) setScore(score + 1);

        // Auto next question delay
        setTimeout(() => {
            if (currentIndex < QUESTIONS.length - 1) {
                setCurrentIndex(currentIndex + 1);
                setSelectedOption(null);
                setIsCorrect(null);
            } else {
                setShowResult(true);
            }
        }, 1500);
    };

    return (
        <Container maxWidth="sm" sx={{ py: 6 }}>
            <Typography variant="h3" align="center" gutterBottom color="primary.main" sx={{ fontWeight: 'bold' }}>
                Spelling Bee
            </Typography>

            <InstructionBox
                title="Find the Correct Spelling"
                instructions={`Select the correctly spelled version of: "${currentQuestion.misspelled}"`}
            />

            <GameProgressBar current={currentIndex} total={QUESTIONS.length} />

            <Box sx={{ mt: 4 }}>
                {currentQuestion.options.map((option, idx) => (
                    <OptionButton
                        key={idx}
                        onClick={() => handleOptionClick(option)}
                        selected={selectedOption === option}
                        isCorrect={selectedOption === option && isCorrect}
                        isWrong={selectedOption === option && !isCorrect}
                        disabled={!!selectedOption} // Disable all buttons once one is picked
                    >
                        {option}
                    </OptionButton>
                ))}
            </Box>

            {/* Success Dialog */}
            <Dialog open={showResult} maxWidth="xs" fullWidth>
                <DialogTitle sx={{ textAlign: 'center' }}>Game Complete!</DialogTitle>
                <DialogContent sx={{ textAlign: 'center' }}>
                    <Typography variant="h2">📝</Typography>
                    <Typography variant="h5" sx={{ mt: 2 }}>Score: {score} / {QUESTIONS.length}</Typography>
                    <Typography variant="body1" color="text.secondary">Great effort!</Typography>
                </DialogContent>
                <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
                    <Button
                        variant="contained"
                        size="large"
                        onClick={() => navigate('/games/phonology', { 
                            state: { 
                                riskLevel,
                                scores: { 
                                    ...previousScores, 
                                    spelling: { score, total: QUESTIONS.length } 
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

export default SpellingGame;
