# How to Test the React Migration - Quick Guide

## 🎯 Three Simple Steps

### 1️⃣ **Automated Tests** (30 seconds)
```bash
node test-migration.js
```
✅ Should show: "🎉 All tests passed!"

### 2️⃣ **Start the App** (10 seconds)
```bash
npm start
```
✅ App should open without errors

### 3️⃣ **Manual Testing** (5 minutes)
Follow this quick path:

1. **Complete onboarding** (if first run)
   - Click through all slides
   - Click "Get Started"

2. **Test Main View**
   - Try clicking "Start" with empty API key
   - Should see red blink animation

3. **Test Navigation**
   - Click gear icon → Customize view opens
   - Change something (e.g., profile)
   - Click X → returns to Main
   - Click help icon → Help view opens
   - Click X → returns to Main

4. **Test Settings Persistence**
   - Go to Customize
   - Change Layout to "Compact"
   - Close app (X button)
   - Restart app: `npm start`
   - Go to Customize
   - ✅ Should still be "Compact"

5. **Check Console**
   - Press F12 to open DevTools
   - Go to Console tab
   - ✅ Should have no red errors

## ✅ Pass Criteria

If these all work, migration is successful:
- ✅ Test script passes (9/9)
- ✅ App starts without errors
- ✅ All views load correctly
- ✅ Settings persist after restart
- ✅ No console errors

## 🔧 Quick Troubleshooting

**Problem**: App won't start
```bash
npm run build:renderer:dev
npm start
```

**Problem**: Blank white screen
- Press F12 → Check console for errors
- Rebuild: `npm run build:renderer:dev`

**Problem**: Settings don't persist
- Open DevTools → Application → Local Storage
- Should see values stored there

## 📚 Detailed Testing

For comprehensive testing, see:
- **[TESTING_GUIDE.md](TESTING_GUIDE.md)** - 23 detailed tests
- **[VISUAL_TESTING_CHECKLIST.md](VISUAL_TESTING_CHECKLIST.md)** - UI checklist

## 🚀 Build Windows Installer

If all tests pass:
```bash
npm run make
```

Output will be in: `out/make/squirrel.windows/x64/`

---

**That's it!** The migration is tested and ready to use. 🎉
