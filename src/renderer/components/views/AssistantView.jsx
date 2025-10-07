import React from 'react';
import './AssistantView.css';

const AssistantView = ({
    statusText,
    responses,
    currentResponseIndex,
    shouldAnimateResponse,
    isClickThrough,
}) => {
    const currentResponse = responses[currentResponseIndex] || '';

    return (
        <div className={`assistant-view ${isClickThrough ? 'click-through' : ''}`}>
            <div className="assistant-container">
                <div className="status-bar">
                    <div className="status-indicator">
                        <div className="status-dot pulsing"></div>
                        <span className="status-text">{statusText || 'Ready'}</span>
                    </div>
                </div>

                <div className="response-container">
                    {currentResponse ? (
                        <div className={`response-text ${shouldAnimateResponse ? 'fade-in' : ''}`}>
                            <div dangerouslySetInnerHTML={{ __html: currentResponse }} />
                        </div>
                    ) : (
                        <div className="placeholder-text">
                            <p>Waiting for input...</p>
                            <span>Start speaking or share your screen to get AI assistance</span>
                        </div>
                    )}
                </div>

                {responses.length > 1 && (
                    <div className="response-navigation">
                        <span className="response-counter">
                            Response {currentResponseIndex + 1} of {responses.length}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AssistantView;
