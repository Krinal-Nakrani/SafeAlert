import React, { useEffect, useRef } from 'react';

const LiveMap = ({ location, nearbyStations = [] }) => {
  const mapRef = useRef(null);
  const googleMap = useRef(null);

  useEffect(() => {
    if (!window.google || !location) return;

    const { latitude, longitude } = location;
    const center = { lat: latitude, lng: longitude };

    if (!googleMap.current) {
      googleMap.current = new window.google.maps.Map(mapRef.current, {
        center,
        zoom: 15,
        styles: [
          { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
          { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
          { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
          // ... (Dark mode styles)
        ],
        disableDefaultUI: true,
      });
    } else {
      googleMap.current.setCenter(center);
    }

    new window.google.maps.Marker({
      position: center,
      map: googleMap.current,
      title: "Current Location",
      icon: {
        path: window.google.maps.SymbolPath.CIRCLE,
        scale: 10,
        fillColor: "#DC2626",
        fillOpacity: 1,
        strokeWeight: 2,
        strokeColor: "#ffffff",
      },
    });
  }, [location]);

  return (
    <div className="relative w-full h-[400px] rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
      <div ref={mapRef} className="w-full h-full bg-slate-900 flex items-center justify-center text-slate-500">
        {!window.google && (
          <div className="text-center p-6">
            <p className="mb-2">Google Maps API not loaded</p>
            <p className="text-xs">Provide a valid VITE_GOOGLE_MAPS_API_KEY in .env.local</p>
          </div>
        )}
      </div>
      
      {/* Overlay info */}
      <div className="absolute bottom-4 left-4 right-4 glass-morphism p-4 rounded-2xl flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
          <span className="text-sm font-medium">Live Tracking Active</span>
        </div>
        <button className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full transition-colors">
          Expand Map
        </button>
      </div>
    </div>
  );
};

export default LiveMap;
