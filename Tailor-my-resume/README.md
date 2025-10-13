# Tailor My Resume

A simple, lean static web app to help you tailor your resume to specific job descriptions.

## Features

- Extract keywords from job descriptions
- Reorganize your resume content based on relevance
- Copy tailored resume to clipboard
- No animations or complex styling - just functionality
- Completely static - no server required

## How to Use

1. **Build the app** (first time only):
   ```
   npm install
   npm run build
   ```

2. **Open the app**:
   - Simply open `index.html` in your web browser
   - No server needed!

3. **Tailor your resume**:
   - Paste the job description in the left textarea
   - Paste your resume in the right textarea
   - Click "Tailor Resume"
   - The app will analyze keywords and reorganize your resume
   - Copy the tailored version to clipboard

## How It Works

The app:
1. Extracts important keywords from the job description
2. Scores each line of your resume based on keyword matches
3. Reorganizes your resume to highlight the most relevant content
4. Shows you the top keywords it found

## No Dependencies

This app runs entirely in the browser with:
- Pure HTML
- Minimal CSS (no frameworks)
- Vanilla TypeScript (compiled to JavaScript)
- No external libraries or APIs

## Files

- `index.html` - Main HTML file
- `styles.css` - Simple styling
- `app.ts` - TypeScript source code
- `app.js` - Compiled JavaScript (generated)
- `tsconfig.json` - TypeScript configuration

## Development

To rebuild after making changes to `app.ts`:
```
npm run build
```

Then refresh `index.html` in your browser.
