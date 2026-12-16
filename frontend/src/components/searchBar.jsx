
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axiosInstance";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (query.trim()) {
      try {
        const response = await axios.get(`/items/search?q=${query}`);
        navigate("/search-results", { state: { items: response.data } });
      } catch (error) {
        console.error(error);
        alert("❌ Error searching items.");
      }
    }
  };

  return (
    <form onSubmit={handleSearch} className="flex items-center w-full max-w-md">
      <input
        type="text"
        placeholder="Search items..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full border p-2 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        className="bg-blue-700 text-white p-2 rounded-r-md hover:bg-blue-800 transition-colors"
      >
        Search
      </button>
    </form>
  );
}
