import React from 'react';
import './Header.css';

const Header = ({
    currentView,
    advancedMode,
    onCustomizeClick,
    onHelpClick,
    onHistoryClick,
    onAdvancedClick,
    onClose,
}) => {
    const isMainView = currentView === 'main';

    return (
        <header className="app-header">
            <div className="header-content">
                <div className="header-left">
                    <div className="app-title">Cheating Daddy</div>
                </div>
                <div className="header-actions">
                    {isMainView && (
                        <>
                            <button
                                className="icon-button"
                                onClick={onCustomizeClick}
                                title="Customize"
                            >
                                <svg
                                    width="var(--icon-size)"
                                    height="var(--icon-size)"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <circle cx="12" cy="12" r="3" />
                                    <path d="M12 1v6m0 6v6m5.66-13.66l-4.24 4.24m-6.84 6.84l-4.24 4.24m13.66-.66l-4.24-4.24m-6.84-6.84L1.34 5.34" />
                                </svg>
                            </button>
                            <button
                                className="icon-button"
                                onClick={onHistoryClick}
                                title="History"
                            >
                                <svg
                                    width="var(--icon-size)"
                                    height="var(--icon-size)"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                                    <path d="M3 3v5h5" />
                                    <path d="M12 7v5l4 2" />
                                </svg>
                            </button>
                            {advancedMode && (
                                <button
                                    className="icon-button"
                                    onClick={onAdvancedClick}
                                    title="Advanced"
                                >
                                    <svg
                                        width="var(--icon-size)"
                                        height="var(--icon-size)"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    >
                                        <rect x="3" y="3" width="7" height="7" />
                                        <rect x="14" y="3" width="7" height="7" />
                                        <rect x="14" y="14" width="7" height="7" />
                                        <rect x="3" y="14" width="7" height="7" />
                                    </svg>
                                </button>
                            )}
                            <button
                                className="icon-button"
                                onClick={onHelpClick}
                                title="Help"
                            >
                                <svg
                                    width="var(--icon-size)"
                                    height="var(--icon-size)"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <circle cx="12" cy="12" r="10" />
                                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                                    <circle cx="12" cy="17" r="0.5" fill="currentColor" />
                                </svg>
                            </button>
                        </>
                    )}
                    <button className="icon-button close-button" onClick={onClose} title="Close">
                        <svg
                            width="var(--icon-size)"
                            height="var(--icon-size)"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
