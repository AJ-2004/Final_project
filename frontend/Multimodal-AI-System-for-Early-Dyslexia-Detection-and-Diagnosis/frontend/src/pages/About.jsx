import React from 'react';
import { Container, Typography, Box, Paper, Grid, Card, CardContent } from '@mui/material';
import GestureIcon from '@mui/icons-material/Gesture';
import RecordVoiceOverIcon from '@mui/icons-material/RecordVoiceOver';
import VisibilityIcon from '@mui/icons-material/Visibility';

const About = () => {
    return (
        <Container maxWidth="lg" sx={{ py: 8 }}>
            <Box sx={{ mb: 6, textAlign: 'center' }}>
                <Typography variant="h2" gutterBottom color="primary">About DysDiTect</Typography>
                <Typography variant="h5" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto' }}>
                    A multimodal AI system designed to assist in the early screening of dyslexia through handwriting, speech, and eye tracking analysis.
                </Typography>
            </Box>

            <Grid container spacing={4} sx={{ mb: 8 }}>
                <Grid item xs={12} md={6}>
                    <Box sx={{ mt: 2 }}>
                        <Typography variant="body1" paragraph sx={{ fontSize: '1.2rem', textAlign: 'justify' }}>
                            Dyslexia is a common learning difference that affects reading, writing, and spelling. Early detection is crucial for providing effective support.
                        </Typography>
                        <Typography variant="body1" paragraph sx={{ fontSize: '1.2rem', textAlign: 'justify' }}>
                            DysDiTect leverages advanced Machine Learning techniques to analyze subtle patterns that may indicate dyslexia risk. By combining three different modalities provided by the user, we aim to provide a more holistic and accurate screening tool than single-method approaches.
                        </Typography>
                    </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Paper elevation={0} sx={{ p: 4, bgcolor: '#e3f2fd', borderRadius: 4 }}>
                        <Typography variant="h4" gutterBottom>Technologies Used</Typography>
                        <ul>
                            <li><Typography variant="body1"><strong>Convolutional Neural Networks (CNNs)</strong> for analyzing handwriting images.</Typography></li>
                            <li><Typography variant="body1"><strong>Natural Language Processing (NLP) & Audio Analysis</strong> for evaluating reading fluency.</Typography></li>
                            <li><Typography variant="body1"><strong>Computer Vision & Eye Tracking</strong> for monitoring gaze behavior during reading.</Typography></li>
                            <li><Typography variant="body1"><strong>React.js & Material UI</strong> for the user interface.</Typography></li>
                        </ul>
                    </Paper>
                </Grid>
            </Grid>

            <Typography variant="h3" align="center" sx={{ mb: 6 }}>Our Multimodal Approach</Typography>

            <Grid container spacing={4}>
                <Grid item xs={12} md={4}>
                    <Card sx={{ height: '100%', borderRadius: 4, textAlign: 'center' }}>
                        <CardContent>
                            <GestureIcon sx={{ fontSize: 60, color: '#2D9CDB', mb: 2 }} />
                            <Typography variant="h5" gutterBottom>Handwriting</Typography>
                            <Typography variant="body2">Analyzes letter formation, spacing, and line alignment for dysgraphic traits.</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} md={4}>
                    <Card sx={{ height: '100%', borderRadius: 4, textAlign: 'center' }}>
                        <CardContent>
                            <RecordVoiceOverIcon sx={{ fontSize: 60, color: '#2D9CDB', mb: 2 }} />
                            <Typography variant="h5" gutterBottom>Speech</Typography>
                            <Typography variant="body2">Evaluates reading speed, pauses, and phonetic accuracy.</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} md={4}>
                    <Card sx={{ height: '100%', borderRadius: 4, textAlign: 'center' }}>
                        <CardContent>
                            <VisibilityIcon sx={{ fontSize: 60, color: '#2D9CDB', mb: 2 }} />
                            <Typography variant="h5" gutterBottom>Eye Tracking</Typography>
                            <Typography variant="body2">Tracks saccades, fixations, and regression movements while reading.</Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

        </Container>
    );
};

export default About;
