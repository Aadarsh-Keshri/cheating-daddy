import React, { useState, useEffect } from 'react';
import './MainView.css';

const MainView = ({ onStart, onLayoutModeChange }) => {
    const [apiKey, setApiKey] = useState('');
    const [isInitializing, setIsInitializing] = useState(false);
    const [showApiKeyError, setShowApiKeyError] = useState(false);

    useEffect(() => {
        // Load API key from localStorage
        const savedKey = localStorage.getItem('geminiApiKey') || '';
        setApiKey(savedKey);
    }, []);

    const handleStartClick = async () => {
        if (!apiKey.trim()) {
            setShowApiKeyError(true);
            setTimeout(() => setShowApiKeyError(false), 1000);
            return;
        }

        localStorage.setItem('geminiApiKey', apiKey);
        setIsInitializing(true);

        // Call the start function
        if (onStart) {
            onStart();
        }

        setTimeout(() => setIsInitializing(false), 1000);
    };

    const handleApiKeyChange = (e) => {
        setApiKey(e.target.value);
        setShowApiKeyError(false);
    };

    const handleApiKeyHelp = () => {
        if (window.require) {
            const { shell } = window.require('electron');
            shell.openExternal('https://aistudio.google.com/app/apikey');
        }
    };

    return (
        <div className="main-view">
            <div className="welcome">Welcome to Cheating Daddy</div>
            <div className="description">
                Get AI assistance during interviews and meetings. Enter your{' '}
                <span className="link" onClick={handleApiKeyHelp}>
                    Gemini API key
                </span>{' '}
                to get started.
            </div>
            <div className="input-group">
                <input
                    type="password"
                    placeholder="Enter your Gemini API key"
                    value={apiKey}
                    onChange={handleApiKeyChange}
                    className={showApiKeyError ? 'api-key-error' : ''}
                />
                <button
                    className={`start-button ${isInitializing ? 'initializing' : ''}`}
                    onClick={handleStartClick}
                    disabled={isInitializing}
                >
                    {isInitializing ? 'Starting...' : 'Start'}
                    <div className="shortcut-icons">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="4" y="4" width="16" height="16" rx="2" />
                            <path d="M9 12h6" />
                        </svg>
                        <span>+</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 9l7 7 7-7" />
                        </svg>
                    </div>
                </button>
            </div>
            <div className="shortcut-hint">Press Ctrl+Space to start/stop session</div>
        </div>
    );
};

export default MainView;
