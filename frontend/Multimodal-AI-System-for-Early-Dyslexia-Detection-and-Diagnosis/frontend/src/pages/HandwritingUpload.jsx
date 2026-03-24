import React, { useState } from 'react';
import { Container, Typography, Box, Button, Paper, CircularProgress, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import axios from 'axios';

const HandwritingUpload = () => {
    const navigate = useNavigate();
    const [selectedImage, setSelectedImage] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        setError('');

        if (file) {
            if (!file.type.match('image.*')) {
                setError('Please upload a valid image file (JPG, PNG).');
                return;
            }
            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleNext = () => {
        if (!selectedImage) {
            setError('Please upload an image to proceed.');
            return;
        }

        // Navigate to the next page and pass the image URL
        navigate('/reading-test', { 
            state: { handwritingFile: selectedImage }
        });
    };

    return (
        <Container maxWidth="md" sx={{ py: 8 }}>
            <Paper elevation={0} sx={{ p: 4, borderRadius: 4, bgcolor: 'background.paper', border: '1px solid #e0e0e0' }}>
                <Typography variant="h2" gutterBottom color="primary">Handwriting Analysis</Typography>
                <Typography variant="body1" sx={{ mb: 4, fontSize: '1.2rem' }}>
                    Please upload a clear image of English handwritten text (a sentence or small paragraph).
                </Typography>

                <Box
                    sx={{
                        border: '2px dashed #2D9CDB',
                        borderRadius: 4,
                        p: 6,
                        textAlign: 'center',
                        cursor: 'pointer',
                        backgroundColor: '#F7FBFF',
                        '&:hover': { backgroundColor: '#F0F8FF' },
                        mb: 4
                    }}
                    component="label"
                >
                    <input
                        type="file"
                        hidden
                        accept="image/*"
                        onChange={handleFileChange}
                    />
                    {previewUrl ? (
                        <Box sx={{ mt: 2 }}>
                            <img src={previewUrl} alt="Preview" style={{ maxWidth: '100%', maxHeight: '300px', borderRadius: 8 }} />
                            <Typography variant="body2" sx={{ mt: 1 }}>Click to change image</Typography>
                        </Box>
                    ) : (
                        <>
                            <CloudUploadIcon sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
                            <Typography variant="h6">Click to upload image</Typography>
                            <Typography variant="body2" color="text.secondary">Supported formats: JPG, PNG</Typography>
                        </>
                    )}
                </Box>

                {error && (
                    <Alert severity="error" sx={{ mb: 3 }}>
                        {error}
                    </Alert>
                )}

                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <Button
                        variant="contained"
                        size="large"
                        onClick={handleNext}
                        disabled={loading}
                        sx={{ px: 6, color: 'white' }}
                    >
                        {loading ? <CircularProgress size={24} color="inherit" /> : 'Next'}
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
};

export default HandwritingUpload;
