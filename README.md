# LeafGuard AI — Frontend

A React frontend for the LeafGuard AI plant disease detection platform.

---

## 🚀 Quick Start (VS Code)

### 1. Install Node.js
Download from https://nodejs.org (LTS version)

### 2. Open terminal in VS Code
Press `Ctrl + `` (backtick) to open integrated terminal

### 3. Create the project
```bash
npx create-react-app leafguard-ai
cd leafguard-ai
```

### 4. Copy files
Replace/add the files from this folder into your project's `src/` and `public/` directories.

### 5. Install dependencies
```bash
npm install recharts lucide-react react-router-dom
```

### 6. Start the dev server
```bash
npm start
```
Opens at http://localhost:3000

---

## 📁 File Structure

```
src/
├── components/
│   ├── Sidebar.jsx        ← Left navigation panel
│   ├── Navbar.jsx         ← Top navigation bar with tabs
│   ├── Dashboard.jsx      ← Main dashboard layout
│   ├── NewAnalysis.jsx    ← Drag & drop upload box
│   ├── RecentResults.jsx  ← Grid of recent disease results
│   ├── AnalysisAccuracy.jsx ← Line chart for model accuracy
│   ├── RecentlyUploaded.jsx ← Last uploaded image with details
│   └── FloraChat.jsx      ← AI chat widget (bottom right)
├── App.jsx                ← Root component, page routing
├── App.css                ← Global styles + design tokens
└── index.js               ← React entry point
```

---

## 🔌 Backend Integration Points

All backend integration points are marked with `// TODO` comments. Here's a summary:

### 1. Upload Leaf Images — `Dashboard.jsx`
```js
const handleUpload = (files) => {
  // TODO: POST files to your backend
  // uploadToBackend(files).then(result => setUploadData(result))
};
```

### 2. Flora Chat AI — `Dashboard.jsx`
```js
const handleFloraChatMessage = (msg) => {
  // TODO: Send message to your backend AI/LLM service
};
```

### 3. Recent Results — `RecentResults.jsx`
Pass results as a prop:
```jsx
<RecentResults results={yourResultsArray} />
```
Each result: `{ id, title, status, statusColor, imageUrl }`

### 4. Analysis Accuracy Chart — `AnalysisAccuracy.jsx`
Pass chart data as a prop:
```jsx
<AnalysisAccuracy data={yourAccuracyData} />
```
Each point: `{ month: 'Aug', accuracy: 91 }`

### 5. Recently Uploaded — `RecentlyUploaded.jsx`
Pass analysis result from backend:
```jsx
<RecentlyUploaded uploadData={yourData} />
```
Shape: `{ imageUrl, plant, diseaseType, confidence, detectedAreas, recommendation, status, statusPercent }`

---

## 🎨 Design Tokens (App.css)

All colors and spacings are CSS variables:
- `--green-500`: Primary brand green
- `--green-600`: Hover state
- `--gray-100 / --gray-200`: Backgrounds
- `--radius-md / --radius-lg`: Border radii

---

## 📦 Dependencies
- `react` + `react-dom` — core
- `recharts` — accuracy line chart
- `lucide-react` — icons throughout
- `react-router-dom` — routing (ready for multi-page expansion)