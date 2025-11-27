# PhotographySample

A React Native (Expo) demo app — recreating the “Product Photography” screen UI from design mockups.  
This project demonstrates building a responsive, scrollable UI with template grids, dark theming, and interactive selection — perfect for use as a base or reference in creative-tool or e-commerce apps.

## 📸 Demo / Live Preview

Launch in Expo Go (or view via Expo Snack): **[EXPO-GO-LINK]**

## 🧰 Technologies & Tools

- Expo (managed workflow)
- React Native (functional components)
- JavaScript / JSX (no backend, mock data only)
- FlatList for grid layouts
- React state/hooks for interaction

## 🎯 What’s Inside / Features

- Dark-theme UI styled close to mock design
- Scrollable screen containing:
  - Header
  - Search bar
  - Prompt input box
  - Template suggestions grid (3-column FlatList)
  - Monochrome section grid (3-column FlatList)
- Interactive template selection — when a template is selected, a green tick icon appears
- Mock data set for templates (each with id, image, category, isSelected)
- Clean, modular code using functional components & simple state

## 🚀 Getting Started (Run Locally)

**Prerequisites**

- Node.js (LTS recommended)
- npm (or yarn)
- Expo Go app on your mobile device (or iOS/Android emulator) :contentReference[oaicite:0]{index=0}

**Steps**

```bash
# 1. Clone this repo
git clone https://github.com/faizul-hasan/PhotographySample.git

# 2. Navigate to project directory
cd PhotographySample

# 3. Install dependencies
npm install   # or yarn install

# 4. Start the Expo development server
npx expo start

# 5. Open in Expo Go (scan QR) or run on emulator

/PhotographySample
  /assets          # for images or static assets (if any)
  /components      # reusable components (Header, SearchBar, TemplateGrid, etc.)
  /screens         # main screen(s)
  App.js / index.js
  package.json
  ...

```

✅ Status

Completed: UI recreated as per design, interactions working (template select, scrolling, input handling).
This serves as a sample/reference project; no backend integration — purely frontend + mock data.

📄 License

This project is for educational / demonstration purposes. Feel free to fork or adapt it freely.

🙏 Credits

Built by Faizul Hasan

Inspired by design mockups given in assignment specification
