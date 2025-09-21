import { useEffect, useState } from "react";
import axios from "axios";
import RoomForm from "./RoomForm";

export default function AdminRoomsPanel() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);

  useEffect(() => {
    loadRooms();
  }, []);

  const loadRooms = async () => {
    try {
      const res = await axios.get("http://localhost:5028/api/Rooms");
      setRooms(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Failed to load rooms", err);
      setRooms([]);
    } finally {
      setLoading(false);
    }
  };

  const deleteRoom = async (id) => {
    if (!window.confirm("Are you sure you want to delete this room?")) return;
    try {
      await axios.delete(`http://localhost:5028/api/Rooms/${id}`);
      loadRooms();
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  if (loading) return <p>Loading rooms...</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Manage Rooms</h2>
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
        onClick={() => {
          if (showForm && !editingRoom) {
            setShowForm(false);
          } else {
            setEditingRoom(null);
            setShowForm(true);
          }
        }}
      >
        {showForm && !editingRoom ? "× Close" : "+ Add Room"}
      </button>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th>Room ID</th>
            <th>Room Number</th>
            <th>Type</th>
            <th>Capacity</th>
            <th>Price/Night</th>
            <th>Hotel</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rooms.map((room) => (
            <tr key={room.roomID} className="border-b text-center">
              <td>{room.roomID}</td>
              <td>{room.roomNumber}</td>
              <td>{room.roomType}</td>
              <td>{room.capacity}</td>
              <td>${room.pricePerNight}</td>
              <td>{room.hotelName}</td>
              <td>
                <button
                  onClick={() => {
                    setEditingRoom(room);
                    setShowForm(true);
                  }}
                  className="bg-yellow-500 text-white px-2 py-1 rounded mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteRoom(room.roomID)}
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
            <RoomForm
              room={editingRoom}
              onClose={() => setShowForm(false)}
              onSaved={loadRooms}
            />
          </div>
        </div>
      )}
    </div>
  );
}
