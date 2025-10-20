import { useState, useCallback } from "react";
import { GoogleMap, useLoadScript, Marker } from "@react-google-maps/api";
import axios from "../api/axiosInstance";

export default function MapModal({ googleMapsAPIKey, onClose, onSelectLocation }) {
  const { isLoaded } = useLoadScript({ googleMapsApiKey: googleMapsAPIKey });
  const [marker, setMarker] = useState(null);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [loading, setLoading] = useState(false);

  const tamilNaduCenter = { lat: 11.1271, lng: 78.6569 };

  // Single click sets marker and fetches address
  const handleMapClick = useCallback(async (event) => {
    const lat = event.latLng.lat();
    const lng = event.latLng.lng();
    setMarker({ lat, lng });

    try {
      // Reverse geocode to get address
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${googleMapsAPIKey}`
      );
      const data = await res.json();
      if (data.results.length > 0) {
        const place = {
          name: data.results[0].formatted_address.split(",")[0],
          address: data.results[0].formatted_address,
          coordinates: { latitude: lat, longitude: lng },
        };
        setSelectedPlace(place);
      }
    } catch (err) {
      console.error("Reverse geocoding failed", err);
    }
  }, []);

  const handleConfirmLocation = async () => {
    if (!selectedPlace) {
      alert("Please click on the map to select a location.");
      return;
    }
    setLoading(true);

    try {
      // Check for duplicates by lat/lng
      const existingRes = await axios.get("/locations");
      const duplicate = existingRes.data.find(
        loc =>
          loc.coordinates.latitude === selectedPlace.coordinates.latitude &&
          loc.coordinates.longitude === selectedPlace.coordinates.longitude
      );

      let locationData;
      if (duplicate) {
        locationData = duplicate;
      } else {
        const res = await axios.post("/locations", selectedPlace);
        locationData = res.data;
      }

      // Send the location ID back to ReportLost page
      onSelectLocation(locationData);

      // Close modal
      onClose();
    } catch (err) {
      console.error("Failed to save location", err);
      alert("Error saving location.");
    } finally {
      setLoading(false);
    }
  };

  if (!isLoaded) return <div>Loading Map...</div>;

  return (
    <div className="fixed inset-0 z-50">
      <GoogleMap
        mapContainerStyle={{ width: "100vw", height: "100vh" }}
        center={tamilNaduCenter}
        zoom={7}
        onClick={handleMapClick} // Single click now
      >
        {marker && <Marker position={marker} />}
      </GoogleMap>

      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 hover:bg-red-600 transition"
      >
        Close
      </button>

      {/* Confirm Location Button */}
      <button
        onClick={handleConfirmLocation}
        disabled={loading || !selectedPlace}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-green-700 transition z-50"
      >
        {loading ? "Saving..." : "Confirm Location"}
      </button>
    </div>
  );
}
