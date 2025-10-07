# React Architecture Overview

## Component Hierarchy

```
App.jsx (Root)
├── Onboarding View (if first run)
│   └── Multi-step slides with progress
│
└── Main App Container
    ├── Header.jsx
    │   ├── App Title
    │   ├── Navigation Icons
    │   │   ├── Customize
    │   │   ├── History
    │   │   ├── Advanced (conditional)
    │   │   └── Help
    │   └── Close Button
    │
    └── View Container (dynamic)
        ├── MainView.jsx
        │   ├── Welcome Message
        │   ├── API Key Input
        │   ├── Start Button
        │   └── Shortcuts Hint
        │
        ├── CustomizeView.jsx
        │   ├── General Settings
        │   │   ├── Profile Selector
        │   │   ├── Language Selector
        │   │   ├── Screenshot Interval
        │   │   └── Image Quality
        │   ├── Appearance
        │   │   ├── Layout Mode Toggle
        │   │   ├── Font Size Slider
        │   │   └── Transparency Slider
        │   └── Advanced Mode Toggle
        │
        ├── HelpView.jsx
        │   ├── Community Links
        │   ├── Keyboard Shortcuts
        │   └── About Info
        │
        ├── HistoryView.jsx
        │   └── Session History List
        │
        ├── AssistantView.jsx
        │   ├── Status Bar
        │   ├── Response Container
        │   └── Navigation Controls
        │
        └── AdvancedView.jsx
            └── Advanced Settings
```

## State Flow

```
┌─────────────────────────────────────────────────────────┐
│                      App.jsx (State)                     │
├─────────────────────────────────────────────────────────┤
│  States:                                                 │
│  • currentView                                           │
│  • statusText                                            │
│  • isRecording                                           │
│  • sessionActive                                         │
│  • selectedProfile                                       │
│  • selectedLanguage                                      │
│  • selectedScreenshotInterval                            │
│  • selectedImageQuality                                  │
│  • layoutMode                                            │
│  • advancedMode                                          │
│  • responses[]                                           │
│  • currentResponseIndex                                  │
└─────────────────────────────────────────────────────────┘
                    │
                    │ Props ↓
                    │
        ┌───────────┴───────────┐
        │                       │
    ┌───▼────┐          ┌──────▼──────┐
    │ Header │          │    Views    │
    └────────┘          └─────────────┘
                         Props + Callbacks
```

## Data Flow

```
┌──────────────┐
│  LocalStorage│◄────────────┐
└──────┬───────┘             │
       │                     │
       │ Load on mount       │ Save on change
       ▼                     │
┌──────────────┐             │
│  React State │─────────────┘
└──────┬───────┘
       │
       │ Pass via props
       ▼
┌──────────────┐
│  Components  │
└──────────────┘
```

## IPC Communication

```
┌─────────────────────────────────────────────┐
│         Electron Main Process               │
│  (src/index.js, src/utils/window.js)        │
└───────────────┬─────────────────────────────┘
                │
                │ IPC Events
                │
┌───────────────▼─────────────────────────────┐
│         Renderer Process (React)            │
│         (src/renderer/App.jsx)              │
├─────────────────────────────────────────────┤
│  useEffect(() => {                          │
│    ipcRenderer.on('update-response', ...)   │
│    ipcRenderer.on('update-status', ...)     │
│    ipcRenderer.on('click-through', ...)     │
│  }, [])                                     │
└─────────────────────────────────────────────┘
                │
                │ Update State
                ▼
┌─────────────────────────────────────────────┐
│         React Components Re-render          │
└─────────────────────────────────────────────┘
```

## Build Process

```
┌──────────────────────┐
│  src/renderer/*.jsx  │
│  src/renderer/*.css  │
└──────────┬───────────┘
           │
           │ Webpack + Babel
           ▼
┌──────────────────────┐
│   dist/renderer.js   │  ◄── Bundled & Minified
│   dist/index.html    │
└──────────┬───────────┘
           │
           │ Electron Forge
           ▼
┌──────────────────────┐
│  out/make/           │  ◄── Windows Installer
│  *.exe, *.dmg, *.deb │
└──────────────────────┘
```

## Styling Architecture

```
┌─────────────────────────────────────────┐
│       src/renderer/styles.css           │
│       (Global CSS Variables)            │
├─────────────────────────────────────────┤
│  :root {                                │
│    --accent-color: #007aff;             │
│    --text-color: #e5e5e7;               │
│    --background: transparent;           │
│    ...                                  │
│  }                                      │
└──────────────┬──────────────────────────┘
               │
               │ Imported by components
               ▼
┌─────────────────────────────────────────┐
│    Component-specific CSS files         │
├─────────────────────────────────────────┤
│  • Header.css                           │
│  • MainView.css                         │
│  • CustomizeView.css                    │
│  • HelpView.css                         │
│  • HistoryView.css                      │
│  • AssistantView.css                    │
│  • AdvancedView.css                     │
│  • OnboardingView.css                   │
└─────────────────────────────────────────┘
```

## Event Handling

```
User Action
    │
    ▼
React Event Handler
    │
    ├─ Update Local State
    │  (useState setter)
    │
    ├─ Save to LocalStorage
    │  (if persistent)
    │
    ├─ Call Parent Callback
    │  (if needs parent update)
    │
    └─ Send IPC Event
       (if needs main process)
           │
           ▼
       Electron Main Process
           │
           ▼
       System Action / Response
           │
           ▼
       IPC Event Back
           │
           ▼
       React State Update
           │
           ▼
       Component Re-render
```

## View Navigation

```
┌─────────────────────────────────────────┐
│  App State: currentView                 │
└──────────────┬──────────────────────────┘
               │
               ├─ 'onboarding' → OnboardingView
               ├─ 'main'       → MainView
               ├─ 'customize'  → CustomizeView
               ├─ 'help'       → HelpView
               ├─ 'history'    → HistoryView
               ├─ 'assistant'  → AssistantView
               └─ 'advanced'   → AdvancedView
```

## Lifecycle

```
App Mount
    │
    ├─ Load from LocalStorage
    ├─ Set up IPC listeners
    ├─ Apply layout mode to DOM
    └─ Render initial view
         │
         └─ User Interaction
              │
              ├─ State Update
              ├─ Component Re-render
              └─ Side Effects (useEffect)
                   │
                   └─ Persist to LocalStorage
                        or Send IPC
```

---

This architecture provides:
- ✅ Clear separation of concerns
- ✅ Unidirectional data flow
- ✅ Modular component structure
- ✅ Efficient state management
- ✅ Clean IPC communication
- ✅ Maintainable codebase
