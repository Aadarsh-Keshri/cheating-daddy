# Visual Testing Checklist

Use this checklist to manually verify the UI after migration.

## 🚀 Quick Start Test

1. **Run the test script first**:
   ```bash
   node test-migration.js
   ```
   ✅ Should show: "🎉 All tests passed!"

2. **Start the app**:
   ```bash
   npm start
   ```
   ✅ Should open without errors

---

## 📋 Visual Testing Checklist

### ✅ Onboarding View (First Run)

**Reset onboarding** (in DevTools console):
```javascript
localStorage.clear();
location.reload();
```

- [ ] Black gradient background displays
- [ ] Large emoji (👋) visible
- [ ] White title text "Welcome to Cheating Daddy"
- [ ] Gray description text below title
- [ ] 5 progress dots at bottom
- [ ] First dot is blue and elongated (active)
- [ ] "Skip" button on left (gray)
- [ ] "Next" button on right (blue)
- [ ] Click "Next" → advances to slide 2
- [ ] Progress dot #2 becomes active (blue)
- [ ] "Previous" button appears
- [ ] Complete all 5 slides
- [ ] Final slide shows "Get Started" button
- [ ] Click "Get Started" → loads Main view

---

### ✅ Main View

- [ ] Dark semi-transparent background
- [ ] "Welcome to Cheating Daddy" in large white text
- [ ] Description text in gray
- [ ] "Gemini API key" link is blue and underlined
- [ ] Password input field (dark bg, light border)
- [ ] "Start" button (white bg, black text)
- [ ] Shortcut icons next to Start button
- [ ] "Press Ctrl+Space..." hint text at bottom (gray, small)
- [ ] Click link → opens browser to Google AI Studio
- [ ] Empty input + click Start → red blink animation
- [ ] Type anything in input → can click Start

---

### ✅ Header (Visible on all views except Onboarding)

- [ ] Dark semi-transparent bar at top
- [ ] "Cheating Daddy" text on left
- [ ] Icons aligned on right
- [ ] Gear icon (⚙️) - Customize
- [ ] Clock icon (🕐) - History  
- [ ] Grid icon (▦) - Advanced (only if enabled)
- [ ] Help icon (❓) - Help
- [ ] X icon - Close
- [ ] Hover over icon → background turns lighter
- [ ] Hover over X → background turns red
- [ ] Icons are white/light gray

---

### ✅ Customize View

**To access**: Click gear icon in header

- [ ] Dark card with blur effect visible
- [ ] "GENERAL SETTINGS" section title (uppercase, small)
- [ ] Orange/blue accent bar before section title
- [ ] Two-column grid layout for settings
- [ ] **Profile** dropdown (left)
  - [ ] Shows: Interview, Meeting, Presentation, General
- [ ] **Language** dropdown (right)
  - [ ] Shows: English (US), English (UK), Spanish, French, German
- [ ] **Screenshot Interval** dropdown (left)
  - [ ] Shows: 3s, 5s, 10s, 15s
- [ ] **Image Quality** dropdown (right)
  - [ ] Shows: Low, Medium, High
- [ ] "APPEARANCE" section
- [ ] **Layout Mode** dropdown
  - [ ] Shows: Normal, Compact
  - [ ] Description text below changes based on selection
- [ ] **Font Size** slider (12-24px)
  - [ ] Current value shows on right
  - [ ] Drag slider → value updates
- [ ] **Background Transparency** slider (0-100%)
  - [ ] Current percentage shows on right
  - [ ] Drag slider → value updates
- [ ] "ADVANCED" section
- [ ] **Enable Advanced Mode** checkbox
  - [ ] Check it → Advanced icon appears in header
  - [ ] Uncheck it → Advanced icon disappears

**Test persistence**:
- [ ] Change profile to "Meeting"
- [ ] Change layout to "Compact"
- [ ] Enable advanced mode
- [ ] Close app (Ctrl+\ or close window)
- [ ] Restart app
- [ ] Open Customize → settings still show "Meeting", "Compact", checked

---

### ✅ Layout Mode Toggle

**Test Compact Mode**:
1. Go to Customize
2. Change Layout Mode to "Compact"
3. Observe changes:
   - [ ] Window becomes smaller
   - [ ] Header shrinks (less padding)
   - [ ] "Cheating Daddy" text smaller
   - [ ] Icons smaller
   - [ ] Main content padding reduced
   - [ ] Font sizes smaller overall

**Test Normal Mode**:
1. Switch back to "Normal"
2. Observe changes:
   - [ ] Everything expands back
   - [ ] Comfortable spacing restored

---

### ✅ Help View

**To access**: Click help icon (❓) in header

- [ ] "Community & Support" section
- [ ] Three clickable cards:
  - [ ] 🌐 Official Website
  - [ ] 📂 GitHub Repository
  - [ ] 💬 Discord Community
- [ ] Hover over card → border changes to blue
- [ ] Click card → opens in default browser (not in app)
- [ ] "Keyboard Shortcuts" section
- [ ] List of shortcuts with keys and descriptions:
  - [ ] Ctrl + Space → Start/Stop Session
  - [ ] Ctrl + M → Toggle Microphone
  - [ ] Ctrl + S → Take Screenshot
- [ ] Shortcut keys shown in monospace font with dark bg
- [ ] "About" section
- [ ] Shows version number (v0.4.0)
- [ ] Shows description

---

### ✅ History View

**To access**: Click clock icon (🕐) in header

- [ ] "Session History" title
- [ ] Gray description text below
- [ ] Large dark card with blur
- [ ] Empty state in center:
  - [ ] Clock icon (large, gray, semi-transparent)
  - [ ] "No session history yet" text
  - [ ] "Start a session to see your history here" hint

---

### ✅ Advanced View

**Prerequisites**: Enable "Advanced Mode" in Customize first

**To access**: Click grid icon (▦) in header

- [ ] "Advanced Settings" title
- [ ] Gray description text below
- [ ] Dark card with blur
- [ ] "Coming Soon" section
- [ ] "Advanced features are currently under development" text

---

### ✅ Assistant View

**To access**: 
1. Enter API key (or any text) in Main view
2. Click "Start"

- [ ] Status bar at top
- [ ] Pulsing dot (animated) next to status
- [ ] "Ready" status text (or other status)
- [ ] Large response container
- [ ] Placeholder text (if no responses):
  - [ ] "Waiting for input..."
  - [ ] Smaller hint text below

---

## 🎨 Style Verification

### Colors
- [ ] Background: Transparent/black gradient
- [ ] Text: Light gray/white (#e5e5e7)
- [ ] Accent: Blue (#007aff)
- [ ] Cards: Semi-transparent white (rgba)
- [ ] Borders: Subtle white with low opacity

### Effects
- [ ] Cards have blur effect (glassmorphism)
- [ ] Smooth transitions when switching views (~150ms)
- [ ] Hover effects on buttons (background color change)
- [ ] Focus effects on inputs (blue border glow)
- [ ] Scrollbars are thin and match theme

### Typography
- [ ] Font family: Inter (or system fallback)
- [ ] Titles: Bold, larger size
- [ ] Body: Regular, readable size
- [ ] Hints/descriptions: Smaller, dimmer gray
- [ ] Monospace for shortcut keys

---

## 🔄 Interaction Testing

### Navigation Flow
Test this path:
1. Start at Main
2. Click Customize → loads instantly
3. Click Help → loads instantly
4. Click History → loads instantly
5. Click X → returns to Main

- [ ] All transitions smooth
- [ ] No flashing/flickering
- [ ] No console errors

### Settings Persistence
1. Change profile to "Presentation"
2. Change language to "Spanish"
3. Set layout to "Compact"
4. Enable advanced mode
5. Set font size to 18px
6. Close app completely
7. Restart app
8. Open Customize

- [ ] Profile still "Presentation"
- [ ] Language still "Spanish"
- [ ] Layout still "Compact"
- [ ] Advanced mode still enabled
- [ ] Font size still 18px

---

## 🐛 Error Checking

### Console (F12 → Console tab)
- [ ] No red errors on app start
- [ ] No errors when navigating views
- [ ] No errors when changing settings
- [ ] Only info/log messages (acceptable)

### Network (F12 → Network tab)
Reload app (Ctrl+R):
- [ ] index.html loads (200 OK)
- [ ] renderer.js loads (200 OK)
- [ ] No failed requests (red)

### React DevTools (if installed)
- [ ] Components tab shows React tree
- [ ] Can click on <App>
- [ ] Can see state variables
- [ ] State updates when interacting

---

## ✨ Final Checks

- [ ] App starts in < 3 seconds
- [ ] UI is responsive (no lag)
- [ ] All text is readable
- [ ] No visual glitches
- [ ] Animations are smooth
- [ ] Can close app properly
- [ ] Window stays on top of others

---

## 🎯 Success Criteria

**Pass if**:
- ✅ All checklist items pass
- ✅ No console errors during normal use
- ✅ App looks polished and professional
- ✅ All interactions work as expected
- ✅ Settings persist correctly

**If anything fails**:
1. Note what failed
2. Check browser console for errors
3. Try rebuilding: `npm run build:renderer:dev`
4. Check TESTING_GUIDE.md for troubleshooting

---

## 📸 Screenshot Reference

Take screenshots of each view for documentation:
1. Onboarding (slide 1)
2. Main View
3. Customize View
4. Help View
5. History View
6. Assistant View
7. Advanced View (if enabled)

Compare with previous version to ensure visual parity.

---

**Testing complete?** If all checks pass, the migration is successful! 🎉

Next: `npm run make` to build Windows installer.
