import React, { useState } from "react";
import searchBg from "../assets/search.jpg";
import OfflineGlobe from "../components/OfflineGlobe";

const Search = () => {
  const [searchInput, setSearchInput] = useState("");
  const [searchResult, setSearchResult] = useState(null);
  const [globePlace, setGlobePlace] = useState("");
  const [globeCoordinates, setGlobeCoordinates] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    setError("");
    if (!searchInput.trim()) return;
    
    try {
      const response = await fetch('/location.json');
      const locations = await response.json();
      
      const result = locations.find(loc => 
        loc.name.toLowerCase().includes(searchInput.trim().toLowerCase())
      );
      
      if (result) {
        setSearchResult(result);
        setGlobePlace(result.name);
        setGlobeCoordinates({ latitude: result.latitude, longitude: result.longitude });
      } else {
        setError("Location not found");
        setSearchResult(null);
      }
    } catch (err) {
      setError("Error searching location");
    }
  };

  const clearSearch = () => {
    setSearchInput("");
    setSearchResult(null);
    setGlobePlace("");
    setGlobeCoordinates(null);
    setError("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "row",
        alignItems: "flex-start",
        justifyContent: "flex-start",
        backgroundImage: `url(${searchBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          marginLeft: "120px",
          marginTop: "100px",
          gap: "44px",
        }}
      >
        <h2
          style={{
            color: "#fff",
            fontWeight: 700,
            fontSize: "2rem",
            textShadow: "0 2px 8px #005bea88",
            margin: 0,
          }}
        >
          Search Places
        </h2>
        
        {searchResult && (
          <div
            style={{
              padding: "12px",
              width: "440px",
              borderRadius: "7px",
              border: "1.5px solid #b3c6ff",
              fontSize: "18px",
              background: "#f4f8ff",
              color: "#333",
              fontWeight: 600,
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
            }}
          >
            📍 {searchResult.name}<br/>
            📍 Lat: {searchResult.latitude}, Lng: {searchResult.longitude}
          </div>
        )}
        
        <input
          type="text"
          placeholder="Enter place name to search..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
          style={{
            padding: "12px",
            width: "440px",
            borderRadius: "7px",
            border: "1.5px solid #b3c6ff",
            fontSize: "18px",
            background: "#fff",
            color: "#222",
            fontWeight: 500,
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
          }}
        />
        
        {error && <div style={{ color: "#ff4444", fontWeight: 600 }}>{error}</div>}
        
        <button
          onClick={handleSearch}
          style={{
            padding: "12px 32px",
            fontSize: "18px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "7px",
            cursor: "pointer",
            fontWeight: 600,
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            alignSelf: "center",
            width: "180px",
          }}
        >
          Search
        </button>
        
        <button
          onClick={clearSearch}
          style={{
            padding: "8px 24px",
            fontSize: "15px",
            backgroundColor: "#005bea",
            color: "white",
            border: "none",
            borderRadius: "7px",
            cursor: "pointer",
            fontWeight: 500,
            alignSelf: "center",
            width: "140px",
          }}
        >
          Clear
        </button>
      </div>
      
      <div style={{ flex: 1, marginTop: "100px", marginLeft: "40px", maxWidth: 600 }}>
        <OfflineGlobe focusPlace={globePlace} coordinates={globeCoordinates} />
      </div>
    </div>
  );
};

export default Search;