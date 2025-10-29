1. 🚗 Vehicle Tracker App
A React + Vite web application that simulates a vehicle moving along a predefined route on an interactive map.
2.🌍 Live Demo
  🔗 View Live Project on Vercel(vehicle-tracker-5qc53l8ev-radhikas-projects-3c819d2f.vercel.app)
  💻 GitHub Repository(https://github.com/radhika-paladi/vehicle-tracker-app)
3.📌 Features
  🗺️ Interactive Map using React-Leaflet + OpenStreetMap
  🚘 Animated Vehicle Marker that moves smoothly along the route
  🔴 Dynamic Route Drawing (red path shows the traveled portion)
  ⏯️ Play / Pause / Reset Controls for simulation
  📍 Real-Time Metadata Display:
       Current Coordinates
       Timestamp
       Speed (calculated in km/h)
 📱Fully responsive UI built with Tailwind CSS
🛠️ Tech Stack
4. Category	Technology
   Frontend Framework	- React.js (Vite)
   Map Library - React-Leaflet + Leaflet
   Styling - Tailwind CSS
   Build Tool	- Vite
   Deployment	- Vercel
5. ⚙️ Installation and Setup

    1. Clone the repository

        git clone https://github.com/your-username/vehicle-tracker-app.git
        cd vehicle-tracker-app
    2. Install dependencies
       npm install
    3. Run the app locally
       npm run dev
       Then open http://localhost:5173
       in your browser.
    4. Build for production
       npm run build
    5. Deploy
       Upload the dist/ folder to any static hosting (e.g. Vercel, Netlify).

6. 📂 Project Structure
    vehicle-tracker-app/
    ├── public/
    │   └── dummy-route.json         # Static route data
    ├── src/
    │   ├── AnimatedMarker.jsx       # Smooth vehicle animation
    │   ├── VehicleMap.jsx           # Core map + logic
    │   ├── utils.js                 # Speed calculation helper
    │   └── App.jsx                  # Main entry point
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── package.json
    └── vite.config.js   
