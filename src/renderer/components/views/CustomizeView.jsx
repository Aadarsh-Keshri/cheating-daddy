import React, { useState, useEffect } from 'react';
import './CustomizeView.css';

const CustomizeView = ({
    selectedProfile,
    selectedLanguage,
    selectedScreenshotInterval,
    selectedImageQuality,
    layoutMode,
    advancedMode,
    onProfileChange,
    onLanguageChange,
    onScreenshotIntervalChange,
    onImageQualityChange,
    onLayoutModeChange,
    onAdvancedModeChange,
}) => {
    const [fontSize, setFontSize] = useState(parseInt(localStorage.getItem('fontSize')) || 16);
    const [backgroundTransparency, setBackgroundTransparency] = useState(
        parseFloat(localStorage.getItem('backgroundTransparency')) || 0.8
    );

    const profiles = [
        { value: 'interview', label: 'Interview' },
        { value: 'meeting', label: 'Meeting' },
        { value: 'presentation', label: 'Presentation' },
        { value: 'general', label: 'General' },
    ];

    const languages = [
        { value: 'en-US', label: 'English (US)' },
        { value: 'en-GB', label: 'English (UK)' },
        { value: 'es-ES', label: 'Spanish' },
        { value: 'fr-FR', label: 'French' },
        { value: 'de-DE', label: 'German' },
    ];

    const screenshotIntervals = [
        { value: '3', label: '3 seconds' },
        { value: '5', label: '5 seconds' },
        { value: '10', label: '10 seconds' },
        { value: '15', label: '15 seconds' },
    ];

    const imageQualities = [
        { value: 'low', label: 'Low' },
        { value: 'medium', label: 'Medium' },
        { value: 'high', label: 'High' },
    ];

    const handleFontSizeChange = (e) => {
        const newSize = parseInt(e.target.value);
        setFontSize(newSize);
        localStorage.setItem('fontSize', newSize);
    };

    const handleBackgroundTransparencyChange = (e) => {
        const newValue = parseFloat(e.target.value);
        setBackgroundTransparency(newValue);
        localStorage.setItem('backgroundTransparency', newValue);
    };

    return (
        <div className="customize-view">
            <div className="settings-container">
                <div className="settings-section">
                    <div className="section-title">
                        <span>General Settings</span>
                    </div>
                    <div className="form-grid">
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Profile</label>
                                <select
                                    className="form-control"
                                    value={selectedProfile}
                                    onChange={(e) => onProfileChange(e.target.value)}
                                >
                                    {profiles.map((profile) => (
                                        <option key={profile.value} value={profile.value}>
                                            {profile.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Language</label>
                                <select
                                    className="form-control"
                                    value={selectedLanguage}
                                    onChange={(e) => onLanguageChange(e.target.value)}
                                >
                                    {languages.map((lang) => (
                                        <option key={lang.value} value={lang.value}>
                                            {lang.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Screenshot Interval</label>
                                <select
                                    className="form-control"
                                    value={selectedScreenshotInterval}
                                    onChange={(e) => onScreenshotIntervalChange(e.target.value)}
                                >
                                    {screenshotIntervals.map((interval) => (
                                        <option key={interval.value} value={interval.value}>
                                            {interval.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Image Quality</label>
                                <select
                                    className="form-control"
                                    value={selectedImageQuality}
                                    onChange={(e) => onImageQualityChange(e.target.value)}
                                >
                                    {imageQualities.map((quality) => (
                                        <option key={quality.value} value={quality.value}>
                                            {quality.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="settings-section">
                    <div className="section-title">
                        <span>Appearance</span>
                    </div>
                    <div className="form-grid">
                        <div className="form-group">
                            <label className="form-label">Layout Mode</label>
                            <select
                                className="form-control"
                                value={layoutMode}
                                onChange={(e) => onLayoutModeChange(e.target.value)}
                            >
                                <option value="normal">Normal</option>
                                <option value="compact">Compact</option>
                            </select>
                            <div className="form-description">
                                {layoutMode === 'compact'
                                    ? 'Smaller window with reduced padding'
                                    : 'Standard layout with comfortable spacing'}
                            </div>
                        </div>
                        <div className="form-group full-width">
                            <div className="slider-container">
                                <div className="slider-header">
                                    <label className="form-label">Font Size</label>
                                    <span className="slider-value">{fontSize}px</span>
                                </div>
                                <input
                                    type="range"
                                    className="slider-input"
                                    min="12"
                                    max="24"
                                    step="1"
                                    value={fontSize}
                                    onChange={handleFontSizeChange}
                                />
                            </div>
                        </div>
                        <div className="form-group full-width">
                            <div className="slider-container">
                                <div className="slider-header">
                                    <label className="form-label">Background Transparency</label>
                                    <span className="slider-value">
                                        {Math.round(backgroundTransparency * 100)}%
                                    </span>
                                </div>
                                <input
                                    type="range"
                                    className="slider-input"
                                    min="0"
                                    max="1"
                                    step="0.01"
                                    value={backgroundTransparency}
                                    onChange={handleBackgroundTransparencyChange}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="settings-section">
                    <div className="section-title">
                        <span>Advanced</span>
                    </div>
                    <div className="form-group">
                        <label className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={advancedMode}
                                onChange={(e) => onAdvancedModeChange(e.target.checked)}
                            />
                            <span>Enable Advanced Mode</span>
                        </label>
                        <div className="form-description">
                            Adds advanced features and settings to the main navigation
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomizeView;
