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

  const parseCoordinate = (input, type) => {
    const trimmed = input.trim();
    const match = trimmed.match(/^(-?\d+(\.\d+)?)\s*([NSEW]?)$/i);
    if (!match) return NaN;

    const value = parseFloat(match[1]);
    const direction = match[3]?.toUpperCase();

    if (type === 'lat') {
      if (direction === 'S') return -Math.abs(value);
      if (direction === 'N' || !direction) return Math.abs(value);
      return NaN; // Invalid for lat
    } else if (type === 'lon') {
      if (direction === 'W') return -Math.abs(value);
      if (direction === 'E' || !direction) return Math.abs(value);
      return NaN; // Invalid for lon
    }
    return NaN;
  };

  useEffect(() => {
    const fetchExistingLocations = async () => {
      try {
        const res = await axios.get("/locations");
        setExistingLocations(res.data);
      } catch (err) {
        console.error("Failed to fetch existing locations", err);
      }
    };
    fetchExistingLocations();
  }, []);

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

  const handleSelectExistingLocation = (location) => {
    setSelectedExistingLocation(location);
    setManualName(location.name);
    setManualLat(location.coordinates.latitude >= 0 ? `${location.coordinates.latitude} N` : `${-location.coordinates.latitude} S`);
    setManualLon(location.coordinates.longitude >= 0 ? `${location.coordinates.longitude} E` : `${-location.coordinates.longitude} W`);
    setSelectedPlace({
      name: location.name,
      address: location.address,
      coordinates: location.coordinates,
    });
    // Optionally, add marker on map
    if (map) {
      map.setView([location.coordinates.latitude, location.coordinates.longitude], 15);
      addMarkerAndSetPlace(location.coordinates.latitude, location.coordinates.longitude);
    }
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
      {/* Header with toggle */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-20 flex items-center gap-3 bg-white shadow-md px-4 py-2 rounded-lg border">
        <span className="font-semibold text-gray-700">Mode:</span>
        <button
          className={`px-3 py-1 rounded-lg font-medium ${
            !manualMode ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
          onClick={() => setManualMode(false)}
        >
          Map
        </button>
        <button
          className={`px-3 py-1 rounded-lg font-medium ${
            manualMode ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
          onClick={() => setManualMode(true)}
        >
          Manual
        </button>
      </div>

      {/* Manual Input Fields */}
      {manualMode ? (
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-20 bg-white p-4 rounded-xl shadow-lg w-11/12 max-w-md border border-gray-200">
          <h3 className="font-bold text-gray-800 mb-3 text-lg">Enter Location Manually</h3>

          {/* Existing Locations Dropdown */}
          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Select Existing Location (Optional)
            </label>
            <select
              value={selectedExistingLocation?._id || ""}
              onChange={(e) => {
                const selectedId = e.target.value;
                const location = existingLocations.find(loc => loc._id === selectedId);
                if (location) {
                  handleSelectExistingLocation(location);
                } else {
                  setSelectedExistingLocation(null);
                }
              }}
              className="w-full border rounded-lg px-3 py-2 text-gray-800"
            >
              <option value="">-- Select Existing Location --</option>
              {existingLocations.map((location) => (
                <option key={location._id} value={location._id}>
                  {location.name} ({location.coordinates.latitude.toFixed(4)}, {location.coordinates.longitude.toFixed(4)})
                </option>
              ))}
            </select>
          </div>

          <div className="mb-2">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Location Name
            </label>
            <input
              type="text"
              value={manualName}
              onChange={(e) => {
                setManualName(e.target.value);
                setSelectedExistingLocation(null); // Clear selection when editing
              }}
              placeholder="e.g., Virudhunagar Bus Stand"
              className="w-full border rounded-lg px-3 py-2 text-gray-800"
            />
          </div>

          <div className="flex gap-3">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Latitude (e.g., 9.5855 N)
              </label>
              <input
                type="text"
                value={manualLat}
                onChange={(e) => {
                  setManualLat(e.target.value);
                  setSelectedExistingLocation(null); // Clear selection when editing
                }}
                placeholder="e.g., 9.5855 N"
                className="w-full border rounded-lg px-3 py-2 text-gray-800"
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Longitude (e.g., 77.9579 E)
              </label>
              <input
                type="text"
                value={manualLon}
                onChange={(e) => {
                  setManualLon(e.target.value);
                  setSelectedExistingLocation(null); // Clear selection when editing
                }}
                placeholder="e.g., 77.9579 E"
                className="w-full border rounded-lg px-3 py-2 text-gray-800"
              />
            </div>
          </div>
        </div>
      ) : (
        // Map search bar (only visible in map mode)
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-20 w-11/12 max-w-md">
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
      )}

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
