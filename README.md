# Location Mapper - React Application

A professional React application for managing and visualizing multiple geographic locations on an interactive Leaflet map.

## Features

- ✨ **Multiple Location Management**: Add, edit, and remove multiple locations dynamically
- 🗺️ **Interactive Leaflet Map**: Real-time visualization of all entered locations
- 🎨 **Modern UI**: Built with Tailwind CSS for a clean, responsive design
- 📍 **Smart Map Updates**: Automatically centers and zooms to show all markers
- ✅ **Validation**: Real-time coordinate validation with visual feedback
- 🎯 **Accessible**: Uses Radix UI components for better accessibility
- 📱 **Responsive**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **React 18** with TypeScript
- **Leaflet** & **React-Leaflet** for mapping
- **Tailwind CSS** for styling
- **Radix UI** for accessible components
- **Lucide React** for beautiful icons
- **Vite** for fast development and building

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Usage

1. **Add a Location**: Click the "+ Add Location" button to add a new location entry
2. **Enter Coordinates**: 
   - Enter a name for the location (optional)
   - Enter latitude (e.g., 40.7128)
   - Enter longitude (e.g., -74.0060)
3. **View on Map**: Valid coordinates will automatically appear as markers on the map
4. **Remove Location**: Click the X button on any location to remove it
5. **Map Interaction**: Click markers to see location details in a popup

## Coordinate Examples

- **New York City**: Lat: 40.7128, Lng: -74.0060
- **London**: Lat: 51.5074, Lng: -0.1278
- **Tokyo**: Lat: 35.6762, Lng: 139.6503
- **Sydney**: Lat: -33.8688, Lng: 151.2093
- **Paris**: Lat: 48.8566, Lng: 2.3522

## Project Structure

```
location-mapper/
├── LocationMapForm.tsx    # Main component with form and map
├── App.tsx               # Root application component
├── main.tsx             # Application entry point
├── index.css            # Global styles with Tailwind
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.ts       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
├── postcss.config.js    # PostCSS configuration
└── tsconfig.json        # TypeScript configuration
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Type check the project

## Production Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder with:
- Minified JavaScript and CSS
- Code splitting (vendor, leaflet chunks)
- Optimized assets

### Preview Production Build

```bash
npm run preview
```

This serves the production build locally at `http://localhost:4173`.

### Deploy to Static Hosting

The `dist/` folder can be deployed to any static hosting service:

- **Vercel**: `vercel --prod`
- **Netlify**: Drag & drop the `dist/` folder
- **GitHub Pages**: Push `dist/` contents to `gh-pages` branch
- **AWS S3/CloudFront**: Upload `dist/` to S3 bucket
- **nginx**: Serve from `dist/` directory

### Environment Variables

For production deployments, create a `.env.production` file for any environment-specific variables.

## Features Breakdown

### Form Features
- Dynamic location entries with unique IDs
- Real-time validation feedback
- Smooth scrolling for multiple locations
- Clean, intuitive UI with numbered locations

### Map Features
- OpenStreetMap tile layer
- Custom markers for each location
- Popup information on marker click
- Auto-zoom to fit all markers
- Smooth map transitions

### UI/UX Features
- Gradient background
- Card-based layout
- Responsive grid system
- Hover effects and transitions
- Color-coded validation states
- Accessible form labels and inputs

## Customization

### Change Default Map Center
Edit the `defaultCenter` constant in `LocationMapForm.tsx`:
```typescript
const defaultCenter: [number, number] = [YOUR_LAT, YOUR_LNG];
```

### Change Map Style
Modify the TileLayer URL in `LocationMapForm.tsx` to use different map styles:
```typescript
// Example: Use CartoDB Positron
url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
```

### Customize Colors
Edit the Tailwind classes in `LocationMapForm.tsx` or extend the theme in `tailwind.config.js`.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Quick Start Guide

1. Download all files to a folder
2. Run `npm install`
3. Run `npm run dev`
4. Open http://localhost:5173
5. Start adding locations!

## Component Props

The `LocationMapForm` component is self-contained and doesn't require any props. Simply import and use it:

```tsx
import LocationMapForm from './LocationMapForm';

function App() {
  return <LocationMapForm />;
}
```

## State Management

The component uses React's `useState` hook to manage:
- Location entries (array of location objects)
- Each location contains: id, name, latitude, longitude

## Validation

- Coordinates are validated in real-time
- Visual feedback (green for valid, red for invalid)
- Only valid coordinates are displayed on the map
- Empty fields are ignored (no validation errors shown)
