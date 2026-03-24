import React, { useState, useRef, useEffect } from 'react';
import { Container, Typography, Box, Button, Paper, Alert, LinearProgress, Stack, Grid, Dialog, DialogContent, DialogActions } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import MicIcon from '@mui/icons-material/Mic';
import StopIcon from '@mui/icons-material/Stop';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import axios from 'axios';

const ReadingTest = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [recording, setRecording] = useState(false);
    const [audioUrl, setAudioUrl] = useState(null);
    const [countdown, setCountdown] = useState(null);
    const [eyeTrackingActive, setEyeTrackingActive] = useState(false);
    const [recordedMediaUrl, setRecordedMediaUrl] = useState(null);
    const [recordedBlob, setRecordedBlob] = useState(null);
    const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const mediaRecorderRef = useRef(null);
    const videoRef = useRef(null);
    const streamRef = useRef(null);

    useEffect(() => {
        // Cleanup function
        return () => {
            if (streamRef.current) {
                streamRef.current.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                streamRef.current = stream;
                setEyeTrackingActive(true);
            }
        } catch (err) {
            console.error("Camera access denied:", err);
            alert("Please enable camera/mic access for tracking and recording features.");
        }
    };

    const handleStartRecording = () => {
        if (!eyeTrackingActive) {
            startCamera().then(() => {
                // Start countdown after camera is requested
                startCountdown();
            });
        } else {
            startCountdown();
        }
    };

    const startCountdown = () => {
        setCountdown(3);
        let count = 3;
        const interval = setInterval(() => {
            count -= 1;
            setCountdown(count);
            if (count === 0) {
                clearInterval(interval);
                setCountdown(null);
                setRecording(true);
                
                if (streamRef.current) {
                    const mediaRecorder = new MediaRecorder(streamRef.current);
                    mediaRecorderRef.current = mediaRecorder;
                    
                    const chunks = [];
                    mediaRecorder.ondataavailable = (e) => {
                        if (e.data.size > 0) {
                            chunks.push(e.data);
                        }
                    };
                    
                    mediaRecorder.onstop = () => {
                        const blob = new Blob(chunks, { type: 'video/webm' });
                        const url = URL.createObjectURL(blob);
                        setRecordedMediaUrl(url);
                        setAudioUrl(url); // maintain backward compat
                        setRecordedBlob(blob);
                    };
                    
                    mediaRecorder.start();
                }
            }
        }, 1000);
    };

    const handleStopRecording = () => {
        setRecording(false);
        
        if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
            mediaRecorderRef.current.stop();
        }

        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            setEyeTrackingActive(false);
        }
    };

    const handleSubmit = async () => {
        if (!recordedBlob) return;
        
        setIsSubmitting(true);
        const formData = new FormData();
        formData.append('eye_data', recordedBlob, 'reading_video.webm');

        if (!location.state?.handwritingFile) {
            alert("Please upload handwriting image first");
            return;
        }

        formData.append(
            'handwriting_image',
            location.state.handwritingFile,
            'handwriting.jpg'
        );

        const token = localStorage.getItem('token');
        const headers = token ? { Authorization: `Bearer ${token}` } : {};
        
        console.log("Handwriting file:", location.state?.handwritingFile);
        console.log("Video blob:", recordedBlob);

        for (let pair of formData.entries()) {
            console.log(pair[0], pair[1]);
        }

        axios.post(
                `${import.meta.env.VITE_API_URL}/full-assessment`,
                formData,
                {
                    headers: {
                        Authorization: token ? `Bearer ${token}` : "",
                        "Content-Type": "multipart/form-data"
                    }
                }
            )
            .then(response => {
                setIsSubmitting(false);
                navigate('/analysis', { state: { readingResponse: response.data } });
            })
            .catch(err => {
                setIsSubmitting(false);
                console.error(err);
                // Proceed anyway so the flow doesn't break if server is down during dev
                navigate('/analysis');
            });
    };

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Typography variant="h2" gutterBottom color="primary">Reading Assessment</Typography>

            <Grid container spacing={4}>
                {/* Text Column */}
                <Grid item xs={12} md={8}>
                    <Paper elevation={0} sx={{ p: 4, bgcolor: '#FFFBE6', borderRadius: 4, border: '2px solid #F0F0F0' }}>
                        <Typography variant="h6" gutterBottom color="text.secondary">
                            Instructions: Read the following text aloud clearly.
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{
                                fontSize: '1.5rem',
                                lineHeight: 2,
                                fontFamily: 'OpenDyslexic',
                                letterSpacing: '0.05em',
                                color: '#222'
                            }}
                        >
                            The sun was setting behind the mountains, painting the sky in shades of purple and orange.
                            Usually, the birds would return to their nests by now, but today was different.
                            A gentle breeze rustled the leaves, whispering secrets to anyone who would listen.
                            If you looked closely, you could see the first stars appearing, twinkling like tiny diamonds in the vast canvas of the night.
                        </Typography>
                    </Paper>
                </Grid>

                {/* Controls Column */}
                <Grid item xs={12} md={4}>
                    <Box sx={{ position: 'sticky', top: 20 }}>
                        {/* Camera Feed / Eye Tracking Indicator */}
                        <Paper sx={{ mb: 2, overflow: 'hidden', borderRadius: 4, height: 250, bgcolor: 'black', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <video ref={videoRef} autoPlay playsInline muted style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: eyeTrackingActive ? 1 : 0.3 }} />
                            {!eyeTrackingActive && <Typography variant="button" sx={{ color: 'white', position: 'absolute' }}>Camera Off</Typography>}
                            {eyeTrackingActive && (
                                <Box sx={{ position: 'absolute', top: 10, right: 10, bgcolor: 'rgba(0,0,0,0.6)', color: '#4caf50', px: 1, borderRadius: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <VisibilityIcon fontSize="small" /> Tracking Active
                                </Box>
                            )}
                        </Paper>

                        {/* Controls */}
                        <Stack spacing={2}>
                            {countdown !== null ? (
                                <Typography variant="h1" align="center" color="secondary">{countdown}</Typography>
                            ) : (
                                <>
                                    {!recording && !audioUrl && (
                                        <Button
                                            variant="contained"
                                            color="primary"
                                            size="large"
                                            startIcon={<MicIcon />}
                                            onClick={handleStartRecording}
                                            fullWidth
                                            sx={{ color: 'white', py: 2, fontSize: '1.2rem' }}
                                        >
                                            Start Recording
                                        </Button>
                                    )}

                                    {recording && (
                                        <Button
                                            variant="contained"
                                            color="error"
                                            size="large"
                                            startIcon={<StopIcon />}
                                            onClick={handleStopRecording}
                                            fullWidth
                                            sx={{ py: 2, fontSize: '1.2rem' }}
                                        >
                                            Stop Recording
                                        </Button>
                                    )}

                                    {audioUrl && (
                                        <>
                                            <Alert severity="success">Reading recorded successfully!</Alert>
                                            <Button
                                                variant="outlined"
                                                startIcon={<PlayArrowIcon />}
                                                onClick={() => setIsVideoModalOpen(true)}
                                            >
                                                Play Recording
                                            </Button>
                                            <Button
                                                variant="contained"
                                                size="large"
                                                onClick={handleSubmit}
                                                disabled={isSubmitting}
                                                sx={{ color: 'white', py: 2 }}
                                            >
                                                {isSubmitting ? 'Submitting...' : 'Submit Reading Test'}
                                            </Button>
                                        </>
                                    )}
                                </>
                            )}

                            {recording && (
                                <Box>
                                    <Typography variant="caption">Audio/Video recording in progress...</Typography>
                                    <LinearProgress color="secondary" />
                                </Box>
                            )}
                        </Stack>
                    </Box>
                </Grid>
            </Grid>

            <Dialog open={isVideoModalOpen} onClose={() => setIsVideoModalOpen(false)} maxWidth="md" fullWidth>
                <DialogContent sx={{ bgcolor: 'black', p: 0, display: 'flex', justifyContent: 'center' }}>
                    {recordedMediaUrl && (
                        <video src={recordedMediaUrl} controls autoPlay style={{ maxWidth: '100%', maxHeight: '70vh' }} />
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setIsVideoModalOpen(false)} color="error">Close</Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};
export default ReadingTest;
