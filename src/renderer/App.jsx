import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import MainView from './components/views/MainView';
import CustomizeView from './components/views/CustomizeView';
import HelpView from './components/views/HelpView';
import HistoryView from './components/views/HistoryView';
import AssistantView from './components/views/AssistantView';
import OnboardingView from './components/views/OnboardingView';
import AdvancedView from './components/views/AdvancedView';
import './App.css';

const App = () => {
    const [currentView, setCurrentView] = useState(
        localStorage.getItem('onboardingCompleted') ? 'main' : 'onboarding'
    );
    const [statusText, setStatusText] = useState('');
    const [isRecording, setIsRecording] = useState(false);
    const [sessionActive, setSessionActive] = useState(false);
    const [selectedProfile, setSelectedProfile] = useState(localStorage.getItem('selectedProfile') || 'interview');
    const [selectedLanguage, setSelectedLanguage] = useState(localStorage.getItem('selectedLanguage') || 'en-US');
    const [selectedScreenshotInterval, setSelectedScreenshotInterval] = useState(localStorage.getItem('selectedScreenshotInterval') || '5');
    const [selectedImageQuality, setSelectedImageQuality] = useState(localStorage.getItem('selectedImageQuality') || 'medium');
    const [layoutMode, setLayoutMode] = useState(localStorage.getItem('layoutMode') || 'normal');
    const [advancedMode, setAdvancedMode] = useState(localStorage.getItem('advancedMode') === 'true');
    const [responses, setResponses] = useState([]);
    const [currentResponseIndex, setCurrentResponseIndex] = useState(-1);
    const [isClickThrough, setIsClickThrough] = useState(false);
    const [awaitingNewResponse, setAwaitingNewResponse] = useState(false);
    const [currentResponseIsComplete, setCurrentResponseIsComplete] = useState(true);
    const [shouldAnimateResponse, setShouldAnimateResponse] = useState(false);

    // Apply layout mode to document root
    useEffect(() => {
        const root = document.documentElement;
        if (layoutMode === 'compact') {
            root.classList.add('compact-layout');
        } else {
            root.classList.remove('compact-layout');
        }
    }, [layoutMode]);

    // Set up IPC listeners
    useEffect(() => {
        if (window.require) {
            const { ipcRenderer } = window.require('electron');
            
            const handleUpdateResponse = (_, response) => {
                handleSetResponse(response);
            };

            const handleUpdateStatus = (_, status) => {
                handleSetStatus(status);
            };

            const handleClickThroughToggled = (_, isEnabled) => {
                setIsClickThrough(isEnabled);
            };

            ipcRenderer.on('update-response', handleUpdateResponse);
            ipcRenderer.on('update-status', handleUpdateStatus);
            ipcRenderer.on('click-through-toggled', handleClickThroughToggled);

            return () => {
                ipcRenderer.removeAllListeners('update-response');
                ipcRenderer.removeAllListeners('update-status');
                ipcRenderer.removeAllListeners('click-through-toggled');
            };
        }
    }, []);

    const handleSetStatus = (text) => {
        setStatusText(text);
        
        if (text.includes('Ready') || text.includes('Listening') || text.includes('Error')) {
            setCurrentResponseIsComplete(true);
        }
    };

    const handleSetResponse = (response) => {
        const isFillerResponse =
            response.length < 30 &&
            (response.toLowerCase().includes('hmm') ||
                response.toLowerCase().includes('okay') ||
                response.toLowerCase().includes('next') ||
                response.toLowerCase().includes('go on') ||
                response.toLowerCase().includes('continue'));

        if (awaitingNewResponse || responses.length === 0) {
            setResponses(prev => [...prev, response]);
            setCurrentResponseIndex(responses.length);
            setAwaitingNewResponse(false);
            setCurrentResponseIsComplete(false);
        } else if (!currentResponseIsComplete && !isFillerResponse && responses.length > 0) {
            setResponses(prev => [...prev.slice(0, prev.length - 1), response]);
        } else {
            setResponses(prev => [...prev, response]);
            setCurrentResponseIndex(responses.length);
            setCurrentResponseIsComplete(false);
        }
        setShouldAnimateResponse(true);
    };

    const handleLayoutModeChange = (mode) => {
        setLayoutMode(mode);
        localStorage.setItem('layoutMode', mode);
    };

    const handleAdvancedModeChange = (enabled) => {
        setAdvancedMode(enabled);
        localStorage.setItem('advancedMode', enabled);
    };

    const handleProfileChange = (profile) => {
        setSelectedProfile(profile);
        localStorage.setItem('selectedProfile', profile);
    };

    const handleLanguageChange = (language) => {
        setSelectedLanguage(language);
        localStorage.setItem('selectedLanguage', language);
    };

    const handleScreenshotIntervalChange = (interval) => {
        setSelectedScreenshotInterval(interval);
        localStorage.setItem('selectedScreenshotInterval', interval);
    };

    const handleImageQualityChange = (quality) => {
        setSelectedImageQuality(quality);
        localStorage.setItem('selectedImageQuality', quality);
    };

    const handleClose = async () => {
        if (currentView === 'customize' || currentView === 'help' || currentView === 'history') {
            setCurrentView('main');
        } else if (currentView === 'assistant') {
            if (window.cheddar && window.cheddar.stopCapture) {
                window.cheddar.stopCapture();
            }

            if (window.require) {
                const { ipcRenderer } = window.require('electron');
                await ipcRenderer.invoke('close-session');
            }
            setSessionActive(false);
            setCurrentView('main');
        } else {
            if (window.require) {
                const { ipcRenderer } = window.require('electron');
                ipcRenderer.send('close-window');
            }
        }
    };

    const handleStart = () => {
        setCurrentView('assistant');
        setSessionActive(true);
    };

    const handleOnboardingComplete = () => {
        localStorage.setItem('onboardingCompleted', 'true');
        setCurrentView('main');
    };

    const renderView = () => {
        switch (currentView) {
            case 'onboarding':
                return <OnboardingView onComplete={handleOnboardingComplete} />;
            case 'main':
                return (
                    <MainView
                        onStart={handleStart}
                        onLayoutModeChange={handleLayoutModeChange}
                    />
                );
            case 'customize':
                return (
                    <CustomizeView
                        selectedProfile={selectedProfile}
                        selectedLanguage={selectedLanguage}
                        selectedScreenshotInterval={selectedScreenshotInterval}
                        selectedImageQuality={selectedImageQuality}
                        layoutMode={layoutMode}
                        advancedMode={advancedMode}
                        onProfileChange={handleProfileChange}
                        onLanguageChange={handleLanguageChange}
                        onScreenshotIntervalChange={handleScreenshotIntervalChange}
                        onImageQualityChange={handleImageQualityChange}
                        onLayoutModeChange={handleLayoutModeChange}
                        onAdvancedModeChange={handleAdvancedModeChange}
                    />
                );
            case 'help':
                return <HelpView />;
            case 'history':
                return <HistoryView />;
            case 'assistant':
                return (
                    <AssistantView
                        statusText={statusText}
                        responses={responses}
                        currentResponseIndex={currentResponseIndex}
                        shouldAnimateResponse={shouldAnimateResponse}
                        isClickThrough={isClickThrough}
                    />
                );
            case 'advanced':
                return <AdvancedView />;
            default:
                return <MainView onStart={handleStart} />;
        }
    };

    const getMainContentClasses = () => {
        const classes = ['main-content'];
        if (currentView === 'assistant') {
            classes.push('assistant-view');
        } else if (currentView === 'onboarding') {
            classes.push('onboarding-view');
        } else {
            classes.push('with-border');
        }
        return classes.join(' ');
    };

    if (currentView === 'onboarding') {
        return renderView();
    }

    return (
        <div className="app-container">
            <div className="window-container">
                <div className="container">
                    <Header
                        currentView={currentView}
                        advancedMode={advancedMode}
                        onCustomizeClick={() => setCurrentView('customize')}
                        onHelpClick={() => setCurrentView('help')}
                        onHistoryClick={() => setCurrentView('history')}
                        onAdvancedClick={() => setCurrentView('advanced')}
                        onClose={handleClose}
                    />
                    <div className={getMainContentClasses()}>
                        <div className="view-container">{renderView()}</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default App;
