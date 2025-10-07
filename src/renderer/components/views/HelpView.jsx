import React from 'react';
import './HelpView.css';

const HelpView = () => {
    const handleExternalLinkClick = (url) => {
        if (window.require) {
            const { shell } = window.require('electron');
            shell.openExternal(url);
        }
    };

    return (
        <div className="help-view">
            <div className="help-container">
                <div className="option-group">
                    <div className="option-label">
                        <span>Community & Support</span>
                    </div>
                    <div className="community-links">
                        <div
                            className="community-link"
                            onClick={() => handleExternalLinkClick('https://cheatingdaddy.com')}
                        >
                            🌐 Official Website
                        </div>
                        <div
                            className="community-link"
                            onClick={() =>
                                handleExternalLinkClick('https://github.com/sohzm/cheating-daddy')
                            }
                        >
                            📂 GitHub Repository
                        </div>
                        <div
                            className="community-link"
                            onClick={() =>
                                handleExternalLinkClick('https://discord.gg/GCBdubnXfJ')
                            }
                        >
                            💬 Discord Community
                        </div>
                    </div>
                </div>

                <div className="option-group">
                    <div className="option-label">
                        <span>Keyboard Shortcuts</span>
                    </div>
                    <div className="shortcuts-list">
                        <div className="shortcut-item">
                            <span className="shortcut-keys">Ctrl + Space</span>
                            <span className="shortcut-description">Start/Stop Session</span>
                        </div>
                        <div className="shortcut-item">
                            <span className="shortcut-keys">Ctrl + M</span>
                            <span className="shortcut-description">Toggle Microphone</span>
                        </div>
                        <div className="shortcut-item">
                            <span className="shortcut-keys">Ctrl + S</span>
                            <span className="shortcut-description">Take Screenshot</span>
                        </div>
                    </div>
                </div>

                <div className="option-group">
                    <div className="option-label">
                        <span>About</span>
                    </div>
                    <div className="about-content">
                        <p>Cheating Daddy v0.4.0</p>
                        <p>AI-powered assistant for interviews and meetings</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HelpView;
