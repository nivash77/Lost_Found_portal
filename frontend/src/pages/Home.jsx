import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="text-center mt-10">
      <h1 className="text-4xl font-bold mb-4 text-blue-700">
        Welcome to the Lost & Found Portal
      </h1>
      <p className="text-gray-600 mb-8">
        Report, claim, or search for lost and found items easily.
      </p>
      <div className="flex justify-center gap-6">
        <Link
          to="/report-lost"
          className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
        >
          Report Lost
        </Link>
        <Link
          to="/report-found"
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          Report Found
        </Link>
        <Link
          to="/found-items"
          className="bg-purple-700 text-white px-6 py-3 rounded-lg hover:bg-purple-800"
        >
          View Found Items
        </Link>
      </div>
    </div>
  );
}
