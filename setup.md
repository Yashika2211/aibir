# AIBIR Setup Guide

## Step 1: Install Node.js

1. **Download Node.js**:
   - Go to [https://nodejs.org/en/download/](https://nodejs.org/en/download/)
   - Download the **Windows Installer (.msi)** for your system (64-bit recommended)
   - Choose the **LTS version** (Long Term Support)

2. **Install Node.js**:
   - Run the downloaded `.msi` file
   - Follow the installation wizard (accept all defaults)
   - Make sure "Add to PATH" is checked
   - Restart your PowerShell/Command Prompt after installation

3. **Verify Installation**:
   ```bash
   node --version
   npm --version
   ```
   You should see version numbers for both commands.

## Step 2: Run the AIBIR Project

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```

3. **Open in Browser**:
   - The app will be available at: `http://localhost:3000`
   - Your browser should automatically open

## Step 3: Demo the Application

### Upload Flow:
1. Enter your name and email
2. Drag & drop a PDF resume or click to browse
3. Click "Start AI Analysis"
4. Watch the beautiful loading animation
5. Get redirected to dashboard with recommendations

### Features to Show:
- **Modern Design**: Apple-inspired glass-morphism UI
- **Smooth Animations**: Fade-ins, hover effects, and transitions
- **Responsive Layout**: Works on desktop and mobile
- **AI Loading**: Engaging brain animation during analysis
- **Match Scores**: Color-coded percentage matches
- **Skill Tags**: Interactive skill highlighting
- **Apply Links**: Direct application buttons

## Troubleshooting

### If Node.js installation fails:
- Try downloading from [https://nodejs.org/](https://nodejs.org/)
- Use the Windows Binary (.zip) if installer doesn't work
- Restart your computer after installation

### If `npm install` fails:
- Try: `npm install --force`
- Or: `npm cache clean --force` then `npm install`

### If port 3000 is busy:
- The app will automatically use port 3001, 3002, etc.
- Or manually specify: `npm run dev -- --port 3001`

### If you see "command not found":
- Restart your terminal/PowerShell
- Make sure Node.js is in your PATH
- Try opening a new PowerShell window as Administrator

## Project Structure

```
aibir-frontend/
├── src/
│   ├── components/     # UI components
│   ├── pages/         # Main pages
│   ├── context/       # State management
│   ├── services/      # API calls
│   └── styles/        # CSS files
├── public/            # Static assets
└── package.json       # Dependencies
```

## Demo Tips

1. **Prepare Sample Resume**: Have a PDF resume ready for upload
2. **Show Loading Animation**: Emphasize the AI analysis animation
3. **Highlight Modern UI**: Point out the glass-morphism effects
4. **Demonstrate Responsiveness**: Resize browser window
5. **Show Match Explanations**: Highlight the AI reasoning feature

## Next Steps

- Connect to your backend API by updating `src/services/api.js`
- Customize colors and branding in `src/index.css`
- Add more animations or features as needed
- Deploy to Vercel, Netlify, or your preferred hosting platform

The app is now ready for your Smart India Hackathon 2025 demo! 🚀