import React from 'react';
import './HistoryView.css';

const HistoryView = () => {
    return (
        <div className="history-view">
            <div className="history-container">
                <div className="history-header">
                    <h2>Session History</h2>
                    <p className="history-description">View your past sessions and responses</p>
                </div>
                <div className="history-content">
                    <div className="empty-state">
                        <svg
                            width="64"
                            height="64"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1"
                        >
                            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                            <path d="M3 3v5h5" />
                            <path d="M12 7v5l4 2" />
                        </svg>
                        <p>No session history yet</p>
                        <span>Start a session to see your history here</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HistoryView;
