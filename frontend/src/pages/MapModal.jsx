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

  // Clean search string
  const cleanQuery = (q) =>
    q.replace(/[&\-]/g, " ").replace(/\s+/g, " ").trim();

  // 🧭 Add marker and get place name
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
    } catch (err) {
      console.error("Reverse geocoding failed", err);
    }
  };

  // 🔍 Enhanced search with POI support and fallback
  const fetchLocation = async (query) => {
    const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(
      query
    )}&addressdetails=1&extratags=1&limit=10&countrycodes=in&viewbox=76,8,80,13&bounded=1`;

    try {
      const res = await fetch(url);
      const data = await res.json();

      // Retry with simplified query if no results
      if (data.length === 0 && query.includes(",")) {
        const shorterQuery = query.split(",").slice(-3).join(",");
        console.warn("Retrying with shorter query:", shorterQuery);
        return await fetchLocation(shorterQuery);
      }

      // If still empty, try with “college” or “shop” appended
      if (data.length === 0) {
        const fallbackQueries = [
          `${query} college`,
          `${query} university`,
          `${query} school`,
          `${query} shop`,
          `${query} institute`,
        ];

        for (const q of fallbackQueries) {
          const retryRes = await fetch(
            `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(
              q
            )}&addressdetails=1&extratags=1&limit=5&countrycodes=in`
          );
          const retryData = await retryRes.json();
          if (retryData.length > 0) return retryData;
        }
      }

      return data;
    } catch (err) {
      console.error("Search failed", err);
      return [];
    }
  };

  // Debounced search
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

  // Select from search result
  const handleSelectSearchResult = (place) => {
    const lat = parseFloat(place.lat);
    const lon = parseFloat(place.lon);

    map.setView([lat, lon], 15);
    addMarkerAndSetPlace(lat, lon);
    setSearchResults([]);
    setSearchQuery(place.display_name);
  };

  // Save location
  const handleConfirmLocation = async () => {
    if (!selectedPlace) {
      alert("Please select a location.");
      return;
    }
    setLoading(true);

    try {
      const existingRes = await axios.get("/locations");
      const duplicate = existingRes.data.find(
        (loc) =>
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
          placeholder="Search location, college, shop, etc..."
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

      {/* Map */}
      <div
        id="leaflet-map"
        style={{
          width: "100vw",
          height: "100vh",
          position: "relative",
          zIndex: 0,
        }}
      ></div>

      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-red-600 transition"
      >
        Close
      </button>

      {/* Confirm */}
      <button
        onClick={handleConfirmLocation}
        disabled={loading || !selectedPlace}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Saving..." : "Confirm Location"}
      </button>
    </div>
  );
}
