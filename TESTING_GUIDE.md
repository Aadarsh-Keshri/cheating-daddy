# Testing Guide - React Migration

## 🧪 How to Test the Migration

This guide walks you through testing all aspects of the React migration to ensure everything works correctly.

## Quick Test (5 minutes)

### 1. Build and Start
```bash
# Clean start
npm install
npm run build:renderer:dev
npm start
```

**Expected**: App should start without errors and display the onboarding screen (first run) or main view.

### 2. Basic Navigation Test
1. Complete onboarding (if shown) by clicking through all slides
2. Click "Get Started" on final slide
3. Main view should appear with API key input
4. Click gear icon (⚙️) to open Customize
5. Click back/close (✕) to return to Main
6. Click help icon (❓) to open Help
7. Click history icon (🕐) to open History

**Expected**: All views should load without errors.

### 3. Settings Test
1. Go to Customize view
2. Change Profile dropdown (try different options)
3. Change Layout Mode to "Compact"
4. Toggle "Enable Advanced Mode" checkbox
5. Adjust Font Size slider
6. Close and reopen app

**Expected**: Settings should persist after restart.

## Detailed Test (15 minutes)

### Test 1: Onboarding Flow
```bash
# Reset onboarding
# Open DevTools and run:
localStorage.clear()
# Restart app
```

**Checklist**:
- [ ] Welcome slide displays with emoji
- [ ] Progress dots show at bottom (5 dots)
- [ ] "Next" button advances slide
- [ ] "Previous" button goes back (after slide 1)
- [ ] "Skip" button completes onboarding
- [ ] "Get Started" on final slide loads Main view
- [ ] Onboarding doesn't show again after completion

### Test 2: Main View
**Checklist**:
- [ ] "Welcome to Cheating Daddy" title displays
- [ ] API key input field is present
- [ ] "Gemini API key" link is clickable (opens browser)
- [ ] Empty API key shows red blink animation
- [ ] Start button displays with shortcut icons
- [ ] Shortcut hint shows at bottom

### Test 3: Customize View
**Checklist**:
- [ ] Profile selector shows 4 options (Interview, Meeting, Presentation, General)
- [ ] Language selector shows 5 languages
- [ ] Screenshot interval selector (3s, 5s, 10s, 15s)
- [ ] Image quality selector (Low, Medium, High)
- [ ] Layout mode toggle (Normal/Compact)
- [ ] Font size slider (12-24px)
- [ ] Background transparency slider (0-100%)
- [ ] Advanced mode checkbox
- [ ] All settings save to localStorage

**Test localStorage persistence**:
```javascript
// In DevTools Console:
localStorage.getItem('selectedProfile')    // Should show current profile
localStorage.getItem('layoutMode')         // Should show 'normal' or 'compact'
localStorage.getItem('advancedMode')       // Should show 'true' or 'false'
localStorage.getItem('fontSize')           // Should show number 12-24
```

### Test 4: Layout Modes
1. Set Layout to "Compact"
2. Observe window size changes
3. Header should be smaller
4. Padding should be reduced
5. Icons should be smaller
6. Switch back to "Normal"
7. Everything should expand

**Expected**: Smooth transition between modes.

### Test 5: Advanced Mode
1. Enable "Advanced Mode" in Customize
2. Return to Main view
3. Look for 4th icon in header (grid icon)
4. Click it to open Advanced view
5. Disable Advanced Mode
6. Return to Main view
7. 4th icon should disappear

**Expected**: Advanced icon appears/disappears based on setting.

### Test 6: Help View
**Checklist**:
- [ ] "Community & Support" section displays
- [ ] 3 clickable links (Website, GitHub, Discord)
- [ ] "Keyboard Shortcuts" section shows shortcuts
- [ ] Each shortcut has keys and description
- [ ] "About" section shows version info
- [ ] External links open in browser (not in app)

### Test 7: History View
**Checklist**:
- [ ] "Session History" title displays
- [ ] Empty state shows clock icon
- [ ] "No session history yet" message
- [ ] "Start a session" hint text

### Test 8: Assistant View
1. Enter a valid API key (or fake one for UI test)
2. Click "Start Session"
3. Assistant view should load

**Checklist**:
- [ ] Status bar displays at top
- [ ] Pulsing status dot visible
- [ ] "Ready" status text shows
- [ ] Response container displays
- [ ] Placeholder shows "Waiting for input..."
- [ ] No console errors

## Integration Tests

### Test 9: IPC Communication
Open DevTools Console and test:

```javascript
// Test 1: Check Electron is available
window.require
// Expected: Function or object

// Test 2: Check IPC renderer
const { ipcRenderer } = window.require('electron')
ipcRenderer
// Expected: Object with on/send/invoke methods

// Test 3: Send test event
ipcRenderer.invoke('get-config')
// Expected: Promise that resolves with config

// Test 4: Check cheddar global
window.cheddar
// Expected: Object (if script.js loaded)
```

### Test 10: LocalStorage Integration
```javascript
// Test all settings keys
const keys = [
    'onboardingCompleted',
    'selectedProfile', 
    'selectedLanguage',
    'selectedScreenshotInterval',
    'selectedImageQuality',
    'layoutMode',
    'advancedMode',
    'fontSize',
    'backgroundTransparency',
    'geminiApiKey'
];

keys.forEach(key => {
    console.log(key, ':', localStorage.getItem(key));
});
// Expected: All keys should have values after using app
```

### Test 11: React DevTools
1. Install React DevTools browser extension
2. Open DevTools
3. Go to "Components" tab
4. Verify component tree:
```
▼ App
  ▼ Header
  ▼ MainView (or current view)
```

5. Click on components to inspect props and state
6. Verify state updates when interacting

## Performance Tests

### Test 12: Build Performance
```bash
# Test development build
time npm run build:renderer:dev
# Expected: < 5 seconds

# Test production build
time npm run build:renderer
# Expected: < 15 seconds
```

### Test 13: Bundle Size
```bash
# Check output sizes
ls -lh dist/
# Expected:
# renderer.js: ~1.3MB (dev) or ~260KB (prod)
# index.html: ~400 bytes
```

### Test 14: Memory Usage
1. Start app
2. Open Task Manager (Windows) or Activity Monitor (Mac)
3. Find the app process
4. Note memory usage
5. Navigate through all views
6. Check memory usage again

**Expected**: 
- Initial: ~100-150 MB
- After navigation: < 200 MB
- No memory leaks (usage shouldn't continuously grow)

## Visual Tests

### Test 15: UI Elements
Take screenshots and verify:

**Header**:
- [ ] App title "Cheating Daddy" visible
- [ ] Icons properly aligned
- [ ] Hover effects work (background color change)
- [ ] Close button turns red on hover

**Cards/Sections**:
- [ ] Semi-transparent background
- [ ] Blur effect visible
- [ ] Border visible but subtle
- [ ] Proper padding and spacing

**Inputs**:
- [ ] Dark background
- [ ] Light text color
- [ ] Blue focus border
- [ ] Placeholder text visible but dim

**Buttons**:
- [ ] White primary button with black text
- [ ] Transparent secondary buttons
- [ ] Hover effects work
- [ ] Cursor changes to pointer

### Test 16: Animations
1. Switch between views rapidly
2. Verify fade-in transitions
3. Test slider interactions
4. Try API key error animation (empty submit)

**Expected**: Smooth 150-300ms transitions, no janky animations.

### Test 17: Responsive Behavior
1. Start in Normal layout
2. Switch to Compact
3. Verify all elements scale down
4. No text overflow or cut-off
5. All buttons still clickable

## Windows Build Test

### Test 18: Package Build
```bash
npm run package
```

**Checklist**:
- [ ] Build completes without errors
- [ ] Output in `out/` folder
- [ ] exe file created
- [ ] Can run the packaged exe

### Test 19: Installer Build
```bash
npm run make
```

**Checklist**:
- [ ] Build completes without errors
- [ ] Installer in `out/make/squirrel.windows/x64/`
- [ ] Can run installer
- [ ] App installs successfully
- [ ] Desktop shortcut created
- [ ] Start menu entry created
- [ ] App launches after install

## Regression Tests

### Test 20: Original Features Still Work
Since this is a UI migration, verify core features weren't broken:

**Electron Features**:
- [ ] Window stays on top
- [ ] Window can be moved with shortcuts
- [ ] Content protection enabled
- [ ] Window randomization working (check console)
- [ ] Global shortcuts registered (check console)

**Data Directories**:
```bash
# Check if data directories exist
# Windows: %USERPROFILE%\cheddar
# Mac: ~/cheddar
# Linux: ~/cheddar
```

## Debugging Tests

### Test 21: Console Errors
1. Open DevTools (F12)
2. Go to Console tab
3. Navigate through all views
4. Change all settings

**Expected**: No red error messages (warnings are okay).

### Test 22: Network Tab
1. Open DevTools
2. Go to Network tab
3. Reload app (Ctrl+R)
4. Verify all resources load:
   - [ ] index.html
   - [ ] renderer.js
   - [ ] Any CSS files

### Test 23: React Strict Mode
React Strict Mode is enabled. Verify no double-render issues:
1. Add console.log in any component
2. Check if it logs twice in development
3. This is expected and normal

## Automated Test Script

Create this script to test quickly:

```javascript
// test-migration.js
console.log('🧪 Testing React Migration...\n');

const tests = {
    'LocalStorage Access': () => typeof localStorage !== 'undefined',
    'React Loaded': () => typeof React !== 'undefined',
    'ReactDOM Loaded': () => typeof ReactDOM !== 'undefined',
    'Root Element': () => document.getElementById('root') !== null,
    'Electron Available': () => typeof window.require !== 'undefined',
    'App Mounted': () => document.querySelector('.app-container') !== null,
};

let passed = 0;
let failed = 0;

Object.entries(tests).forEach(([name, test]) => {
    try {
        const result = test();
        if (result) {
            console.log(`✅ ${name}`);
            passed++;
        } else {
            console.log(`❌ ${name}`);
            failed++;
        }
    } catch (error) {
        console.log(`❌ ${name}: ${error.message}`);
        failed++;
    }
});

console.log(`\n📊 Results: ${passed} passed, ${failed} failed`);
```

Run in DevTools Console after app loads.

## Test Checklist Summary

Quick checklist for complete testing:

- [ ] App builds successfully (dev & prod)
- [ ] App starts without errors
- [ ] Onboarding flow works
- [ ] All views load correctly
- [ ] Navigation between views works
- [ ] Settings persist across restarts
- [ ] Layout modes work
- [ ] Advanced mode toggle works
- [ ] External links open in browser
- [ ] No console errors
- [ ] IPC communication works
- [ ] Windows installer builds successfully
- [ ] Installed app runs correctly

## Common Issues & Solutions

### Issue: "Cannot find module 'react'"
**Solution**: 
```bash
npm install react react-dom
```

### Issue: "dist/index.html not found"
**Solution**: 
```bash
npm run build:renderer:dev
```

### Issue: Blank white screen
**Solution**: 
1. Open DevTools (F12)
2. Check Console for errors
3. Verify `dist/` folder exists
4. Rebuild: `npm run build:renderer:dev`

### Issue: Settings not persisting
**Solution**: 
1. Check localStorage in DevTools
2. Verify no errors in Console
3. Check Application > Local Storage panel

### Issue: Styles not applying
**Solution**: 
1. Check if CSS files loaded (Network tab)
2. Verify style-loader is working
3. Rebuild: `npm run build:renderer:dev`

## Success Criteria

Migration is successful if:
✅ All 23 tests pass
✅ No console errors during normal usage
✅ All views render correctly
✅ Settings persist across restarts
✅ Windows installer builds and installs
✅ App performance is acceptable
✅ No visual regressions

---

**Need help?** Open an issue on GitHub or check the documentation files:
- QUICKSTART.md
- ARCHITECTURE.md
- MIGRATION_SUMMARY.md
