import React, { useEffect, useRef, useState } from "react";
import Globe from "react-globe.gl";

export default function OfflineGlobe({ focusPlace, coordinates }) {
  const globeEl = useRef();
  const [pointsData, setPointsData] = useState([]);

  // Bigger globe dimensions (fit nicely in half screen)
  const [dimensions, setDimensions] = useState({
    width: window.innerWidth * 0.9,
    height: window.innerHeight * 0.9,
  });

  // Update globe size on window resize
  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth * 0.9,
        height: window.innerHeight * 0.9,
      });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Load location data directly from location.json
  const [locationData, setLocationData] = useState([]);
  
  useEffect(() => {
    // Load location.json data
    fetch('/location.json')
      .then(res => res.json())
      .then(data => setLocationData(data))
      .catch(err => console.error('Error loading location.json:', err));
  }, []);
  
  // Find coordinates for a location name
  const findCoordinates = (name) => {
    if (!name || !locationData.length) return null;
    const found = locationData.find(
      (loc) => loc.name.toLowerCase() === name.trim().toLowerCase()
    );
    return found ? { lat: found.latitude, lng: found.longitude } : null;
  };

  // Focus globe on a place and add marker
  useEffect(() => {
    if (!focusPlace || !locationData.length) return;
    
    const coords = findCoordinates(focusPlace);
    if (coords && globeEl.current) {
      console.log(`Rotating to ${focusPlace}:`, coords);
      
      // Rotate globe to the location
      globeEl.current.pointOfView(
        { lat: coords.lat, lng: coords.lng, altitude: 1.5 },
        2500
      );
      
      // Add pin/marker at the location
      setPointsData([
        {
          lat: coords.lat,
          lng: coords.lng,
          size: 1.0,
          color: "#FF0000",
          name: focusPlace
        },
      ]);
    } else if (focusPlace) {
      console.log(`Coordinates not found for: ${focusPlace}`);
    }
  }, [focusPlace, locationData]);

  useEffect(() => {
    if (globeEl.current) {
      // Stop auto-rotation
      globeEl.current.controls().autoRotate = false;

      // Control zoom
      globeEl.current.controls().minDistance = 150;
      globeEl.current.controls().maxDistance = 400;
    }
  }, []);
  return (
    <div
      style={{
        width: "950px",         // 👈 container width fix
        height: "950px",        // 👈 container height fix
        background: "transparent",
        borderRadius: "16px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        marginLeft: "-10px",     // shift right
        marginTop: "-210px",      // 👈 globe ko upar shift karne ke liye
      }}
    >
      <Globe
        ref={globeEl}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
        backgroundColor="rgba(0,0,0,0)"
        pointsData={pointsData}
        pointLat={(d) => d.lat}
        pointLng={(d) => d.lng}
        pointColor={(d) => d.color}
        pointAltitude={() => 0.02}
        pointRadius={(d) => d.size}
        pointLabel={(d) => d.name || focusPlace}
        width={1000}
        height={1000}
        animateIn={true}
        showAtmosphere={true}
        atmosphereColor="rgba(0,0,0,0)"
        atmosphereAltitude={0.15}
        autoRotate={false}
        autoRotateSpeed={0.5}
      />
    </div>
  );
}