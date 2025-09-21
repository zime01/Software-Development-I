import { useEffect, useState } from "react";
import HotelForm from "./HotelForm";
import {
  getAllHotels,
  createHotel,
  updateHotel,
  deleteHotel,
  getALLHotels,
} from "../services/apiHotels";

export default function AdminHotelsPanel() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingHotel, setEditingHotel] = useState(null);

  useEffect(() => {
    loadHotels();
  }, []);

  const loadHotels = async () => {
    setLoading(true);
    try {
      const data = await getALLHotels();
      setHotels(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load hotels", err);
      setHotels([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteHotel = async (id) => {
    if (!window.confirm("Are you sure you want to delete this hotel?")) return;
    try {
      await deleteHotel(id);
      loadHotels();
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  if (loading) return <p>Loading hotels...</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Manage Hotels</h2>
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
        onClick={() => {
          if (showForm && !editingHotel) {
            setShowForm(false);
          } else {
            setEditingHotel(null);
            setShowForm(true);
          }
        }}
      >
        {showForm && !editingHotel ? "× Close" : "+ Add Hotel"}
      </button>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th>Hotel ID</th>
            <th>Name</th>
            <th>Address</th>
            <th>Stars</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {hotels.map((hotel) => (
            <tr key={hotel.hotelID} className="border-b text-center">
              <td>{hotel.hotelID}</td>
              <td>{hotel.name}</td>
              <td>{hotel.address}</td>
              <td>{hotel.stars}</td>
              <td>
                <button
                  onClick={() => {
                    setEditingHotel(hotel);
                    setShowForm(true);
                  }}
                  className="bg-yellow-500 text-white px-2 py-1 rounded mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteHotel(hotel.hotelID)}
                  className="bg-red-500 text-white px-2 py-1 rounded mr-2"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 relative w-full max-w-2xl">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-2 right-2 text-gray-600 hover:text-black text-2xl"
            >
              ×
            </button>
            <HotelForm
              hotel={editingHotel}
              onClose={() => setShowForm(false)}
              onSaved={loadHotels}
            />
          </div>
        </div>
      )}
    </div>
  );
}
