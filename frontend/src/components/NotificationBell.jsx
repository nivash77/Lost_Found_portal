import { useEffect, useState } from "react";
import { FaBell } from "react-icons/fa";
import axios from "../api/axiosInstance";

export default function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [showList, setShowList] = useState(false);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const { data } = await axios.get("/notifications");
        setNotifications(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchNotifications();
  }, []);

  return (
    <div className="relative">
      <button
        onClick={() => setShowList(!showList)}
        className="relative bg-white border rounded-full p-2 hover:bg-gray-100"
      >
        <FaBell className="text-2xl text-blue-600" />
        {notifications.length > 0 && (
          <span className="absolute top-0 right-0 bg-red-600 text-white text-xs px-1.5 rounded-full">
            {notifications.length}
          </span>
        )}
      </button>

      {showList && (
        <div className="absolute right-0 mt-2 w-64 bg-white border shadow-lg rounded-lg p-3">
          <h4 className="font-semibold text-gray-700 mb-2">Notifications</h4>
          {notifications.length === 0 ? (
            <p className="text-gray-500 text-sm">No new notifications</p>
          ) : (
            <ul className="space-y-2">
              {notifications.map((n) => (
                <li key={n._id} className="text-sm border-b pb-1">
                  {n.message}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
