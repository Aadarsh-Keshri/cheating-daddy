import React, { useState } from 'react';
import './OnboardingView.css';

const OnboardingView = ({ onComplete }) => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            title: 'Welcome to Cheating Daddy',
            description: 'Your AI-powered assistant for interviews and meetings',
            emoji: '👋',
        },
        {
            title: 'Get Real-time Assistance',
            description: 'Receive AI-powered suggestions and answers during your sessions',
            emoji: '🤖',
        },
        {
            title: 'Screen & Audio Capture',
            description: 'Capture your screen and audio to provide context to the AI',
            emoji: '🎥',
        },
        {
            title: 'Customize Your Experience',
            description: 'Choose from different profiles and configure settings to your needs',
            emoji: '⚙️',
        },
        {
            title: 'Ready to Start',
            description: 'Enter your Gemini API key and start your first session',
            emoji: '🚀',
        },
    ];

    const handleNext = () => {
        if (currentSlide < slides.length - 1) {
            setCurrentSlide(currentSlide + 1);
        } else {
            onComplete();
        }
    };

    const handlePrevious = () => {
        if (currentSlide > 0) {
            setCurrentSlide(currentSlide - 1);
        }
    };

    const handleSkip = () => {
        onComplete();
    };

    const slide = slides[currentSlide];

    return (
        <div className="onboarding-view">
            <div className="onboarding-container">
                <div className="onboarding-content">
                    <div className="slide-content">
                        <div className="slide-emoji">{slide.emoji}</div>
                        <h1 className="slide-title">{slide.title}</h1>
                        <p className="slide-description">{slide.description}</p>
                    </div>

                    <div className="progress-dots">
                        {slides.map((_, index) => (
                            <div
                                key={index}
                                className={`progress-dot ${index === currentSlide ? 'active' : ''}`}
                            />
                        ))}
                    </div>

                    <div className="onboarding-actions">
                        <button className="onboarding-button secondary" onClick={handleSkip}>
                            Skip
                        </button>
                        <div className="button-group">
                            {currentSlide > 0 && (
                                <button
                                    className="onboarding-button secondary"
                                    onClick={handlePrevious}
                                >
                                    Previous
                                </button>
                            )}
                            <button className="onboarding-button primary" onClick={handleNext}>
                                {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OnboardingView;
