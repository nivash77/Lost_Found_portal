import { useState, useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import axios from "../api/axiosInstance";

export default function MapModal({ onClose, onSelectLocation }) {
  const [map, setMap] = useState(null);
  const [marker, setMarker] = useState(null);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [manualMode, setManualMode] = useState(false);
  const [manualLat, setManualLat] = useState("");
  const [manualLon, setManualLon] = useState("");
  const [manualName, setManualName] = useState("");
  const [existingLocations, setExistingLocations] = useState([]);
  const [selectedExistingLocation, setSelectedExistingLocation] = useState(null);

  const searchTimeout = useRef(null);
  const tamilNaduCenter = [11.1271, 78.6569];

  useEffect(() => {
    const mapInstance = L.map("leaflet-map", {
      center: tamilNaduCenter,
      zoom: 7,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(mapInstance);

    mapInstance.on("click", (e) => {
      const { lat, lng } = e.latlng;
      addMarkerAndSetPlace(lat, lng);
    });

    setMap(mapInstance);
    return () => mapInstance.remove();
  }, []);

  const cleanQuery = (q) => q.replace(/[&\-]/g, " ").replace(/\s+/g, " ").trim();

  const addMarkerAndSetPlace = async (lat, lng) => {
    if (!map) return;
    if (marker) marker.remove();

    const newMarker = L.marker([lat, lng]).addTo(map);
    setMarker(newMarker);

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`
      );
      const data = await res.json();

      const place = {
        name: data.name || data.display_name?.split(",")[0],
        address: data.display_name,
        coordinates: { latitude: lat, longitude: lng },
      };
      setSelectedPlace(place);
      setManualLat(lat >= 0 ? `${lat} N` : `${-lat} S`);
      setManualLon(lng >= 0 ? `${lng} E` : `${-lng} W`);
      setManualName(place.name || "");
    } catch (err) {
      console.error("Reverse geocoding failed", err);
    }
  };

  const fetchLocation = async (query) => {
    const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(
      query
    )}&addressdetails=1&limit=10&countrycodes=in`;
    try {
      const res = await fetch(url);
      const data = await res.json();
      return data;
    } catch (err) {
      console.error("Search failed", err);
      return [];
    }
  };

  const handleSearchChange = (e) => {
    const value = cleanQuery(e.target.value);
    setSearchQuery(value);

    if (searchTimeout.current) clearTimeout(searchTimeout.current);
    if (value.length < 3) {
      setSearchResults([]);
      return;
    }

    searchTimeout.current = setTimeout(async () => {
      const results = await fetchLocation(value);
      setSearchResults(results);
    }, 500);
  };

  const handleSelectSearchResult = (place) => {
    const lat = parseFloat(place.lat);
    const lon = parseFloat(place.lon);

    map.setView([lat, lon], 13);
    addMarkerAndSetPlace(lat, lon);
    setSearchResults([]);
    setSearchQuery(place.display_name);
  };

  const handleConfirmLocation = async () => {
    let placeData = selectedPlace;

    // If in manual mode, build place object manually
    if (manualMode) {
      if (!manualName || !manualLat || !manualLon) {
        alert("Please enter name, latitude, and longitude.");
        return;
      }

      const lat = parseCoordinate(manualLat, 'lat');
      const lon = parseCoordinate(manualLon, 'lon');

      if (isNaN(lat) || isNaN(lon)) {
        alert("Invalid latitude or longitude format. Use format like '9.5855 N' for latitude, '77.9579 E' for longitude.");
        return;
      }

      placeData = {
        name: manualName,
        address: `${manualName}, Lat: ${lat}, Lon: ${lon}`,
        coordinates: { latitude: lat, longitude: lon },
      };
    }

    if (!placeData) {
      alert("Please select or enter a location.");
      return;
    }

    setLoading(true);
    try {
      // If an existing location was selected, use it directly
      if (selectedExistingLocation) {
        onSelectLocation(selectedExistingLocation);
        onClose();
        return;
      }

      // Otherwise, check for duplicates or create new
      const existingRes = await axios.get("/locations");
      const duplicate = existingRes.data.find(
        (loc) =>
          loc.coordinates.latitude === placeData.coordinates.latitude &&
          loc.coordinates.longitude === placeData.coordinates.longitude
      );

      let locationData;
      if (duplicate) {
        locationData = duplicate;
      } else {
        const res = await axios.post("/locations", placeData);
        locationData = res.data;
      }

      onSelectLocation(locationData);
      onClose();
    } catch (err) {
      console.error("Failed to save location", err);
      alert("Error saving location.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col">
      {/* Search box */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-20 w-11/12 max-w-md">
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search location..."
          className="w-full px-4 py-2 rounded-lg shadow-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 bg-white"
        />
        {searchResults.length > 0 && (
          <ul className="bg-white border border-gray-300 mt-1 rounded-lg max-h-60 overflow-auto shadow-lg">
            {searchResults.map((place) => (
              <li
                key={place.place_id}
                onClick={() => handleSelectSearchResult(place)}
                className="px-4 py-2 hover:bg-blue-100 cursor-pointer text-gray-800"
              >
                {place.display_name}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Map (always visible behind) */}
      <div
        id="leaflet-map"
        style={{
          width: "100vw",
          height: "100vh",
          position: "relative",
          zIndex: 0,
        }}
      ></div>

      {/* Buttons */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-red-600 transition"
      >
        Close
      </button>

      <button
        onClick={handleConfirmLocation}
        disabled={loading}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Saving..." : "Confirm Location"}
      </button>
    </div>
  );
}
