# Quick Start Guide - React Version

## 🚀 Getting Started

### Prerequisites
- Node.js v16 or higher
- npm or yarn
- Windows 10/11 (for Windows build)

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Build the React frontend**
   ```bash
   npm run build:renderer:dev
   ```

3. **Start the application**
   ```bash
   npm start
   ```

## 📦 Building for Production

### Create Windows Installer
```bash
npm run make
```

This will:
1. Build the React app (production mode)
2. Package the Electron app
3. Create a Windows installer in `out/make/squirrel.windows/x64/`

### Build Only (No Installer)
```bash
npm run package
```

Creates a packaged app in `out/` without creating installer.

## 🛠️ Development Commands

| Command | Description |
|---------|-------------|
| `npm start` | Build React (dev) + Start Electron |
| `npm run build:renderer` | Build React (production) |
| `npm run build:renderer:dev` | Build React (development) |
| `npm run package` | Package Electron app |
| `npm run make` | Create installer |
| `npm test` | Run tests |

## 📁 Project Structure

```
cheating-daddy/
├── dist/                      # React build output
│   ├── index.html
│   └── renderer.js
├── src/
│   ├── renderer/              # React frontend
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   └── views/
│   │   ├── App.jsx
│   │   ├── index.jsx
│   │   └── styles.css
│   ├── index.js               # Electron main
│   ├── preload.js             # Preload script
│   └── utils/                 # Utilities
├── webpack.config.js          # Webpack config
├── forge.config.js            # Electron Forge config
└── package.json
```

## 🎨 Customization

### Changing Theme Colors
Edit `src/renderer/styles.css`:
```css
:root {
    --accent-color: #007aff;  /* Change primary color */
    --text-color: #e5e5e7;    /* Change text color */
}
```

### Adding New Views
1. Create component in `src/renderer/components/views/`
2. Import in `App.jsx`
3. Add route case in `renderView()` function

### Modifying Layout
- Normal layout: Default spacing and sizes
- Compact layout: Reduced padding, smaller fonts
- Toggle in Customize view

## 🔧 Configuration

### API Key
Set your Gemini API key in the main view or directly in localStorage:
```javascript
localStorage.setItem('geminiApiKey', 'your-api-key');
```

### Settings Location
All settings stored in localStorage:
- `onboardingCompleted` - Onboarding status
- `selectedProfile` - Current profile
- `selectedLanguage` - UI language
- `layoutMode` - normal/compact
- `advancedMode` - true/false
- `fontSize` - Font size (12-24)
- `backgroundTransparency` - 0-1

### Keyboard Shortcuts
Default shortcuts (customizable in app):
- `Ctrl+Space` - Start/Stop session
- `Ctrl+M` - Toggle microphone
- `Ctrl+S` - Take screenshot
- `Ctrl+\` - Toggle visibility
- `Ctrl+↑/↓/←/→` - Move window
- `Ctrl+[/]` - Previous/Next response

## 🐛 Troubleshooting

### App Won't Start
```bash
# Clean and rebuild
rm -rf node_modules dist
npm install
npm run build:renderer:dev
npm start
```

### Build Errors
```bash
# Clear webpack cache
rm -rf dist
npm run build:renderer
```

### Electron Window Issues
- Check `src/utils/window.js` for window configuration
- Verify `dist/index.html` exists after build
- Check console for IPC errors

## 📊 Build Sizes

| Build Type | Size | Notes |
|------------|------|-------|
| Development | 1.28 MB | With source maps |
| Production | 258 KB | Minified |
| Windows Installer | ~150 MB | Includes Electron runtime |

## 🔒 Security Notes

- API keys stored in localStorage (client-side only)
- Content protection enabled by default
- Context isolation currently disabled (TODO: enable)
- Node integration enabled for IPC

## 📱 Platform Support

| Platform | Status | Notes |
|----------|--------|-------|
| Windows | ✅ Fully supported | Squirrel installer |
| macOS | ✅ Supported | DMG builder configured |
| Linux | ✅ Supported | AppImage builder configured |

## 🆘 Need Help?

- **GitHub**: https://github.com/sohzm/cheating-daddy
- **Discord**: https://discord.gg/GCBdubnXfJ
- **Website**: https://cheatingdaddy.com

## 📝 Quick Tips

1. **First Run**: Complete onboarding to unlock main features
2. **API Key**: Get free key at https://aistudio.google.com/app/apikey
3. **Compact Mode**: Use for minimal screen footprint
4. **Shortcuts**: Learn keyboard shortcuts in Help view
5. **Advanced Mode**: Enable in Customize for extra features

---

**Happy coding!** 🎉
