import { useEffect, useState } from "react";
import { parseISO } from "date-fns";
import axios from "axios";

export default function RoomForm({ room, onClose, onSaved }) {
  const formatDateForInput = (dateStr) => {
    if (!dateStr) return "";
    return dateStr.split("T")[0];
  };

  const [form, setForm] = useState({
    roomID: room?.roomID || 0,
    roomNumber: room?.roomNumber || "",
    roomType: room?.roomType || "",

    hotelID: room?.hotelID || 0,

    description: room?.description || "",
    capacity: room?.capacity || 1,
    pricePerNight: room?.pricePerNight || 0,
    availableFrom: formatDateForInput(room?.availableFrom) || "",
    availableTo: formatDateForInput(room?.availableTo) || "",
    metres: room?.metres || "",
    ac: room?.ac || false,
    bathroom: room?.bathroom || false,
    tv: room?.tv || false,
    minibar: room?.minibar || false,
    desk: room?.desk || false,
    sofa: room?.sofa || false,
    heating: room?.heating || false,
    telephone: room?.telephone || false,
  });

  const [errors, setErrors] = useState({});
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5028/api/HotelsGetAllHotels"
        );
        setHotels(res.data);
      } catch (err) {
        console.error("Error fetching hotels", err);
      }
    };
    fetchHotels();
  }, []);

  const validate = () => {
    let newErrors = {};
    if (!form.roomNumber) newErrors.roomNumber = "Room number is required";
    if (!form.roomType) newErrors.roomType = "Room type is required";
    if (!form.hotelID) newErrors.hotelID = "Hotel is required";
    if (form.capacity < 1) newErrors.capacity = "Capacity must be at least 1";
    if (form.pricePerNight <= 0)
      newErrors.pricePerNight = "Price must be greater than 0";

    if (form.availableFrom && form.availableTo) {
      const from = parseISO(form.availableFrom);
      const to = parseISO(form.availableTo);
      if (from >= to) {
        newErrors.availableTo =
          "Available To date must be after Available From date";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      if (form.roomID) {
        await axios.put(`http://localhost:5028/api/Rooms/${form.roomID}`, form);
      } else {
        await axios.post("http://localhost:5028/api/Rooms", form);
      }
      onSaved();
      onClose();
    } catch (err) {
      console.error("Error saving room", err);
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold mb-4">
        {form.roomID ? "Edit Room" : "Add Room"}
      </h2>
      <form
        onSubmit={handleSubmit}
        className="space-y-4 max-h-[70vh] overflow-y-auto pr-2"
      >
        <div>
          <label className="block">Hotel</label>
          <select
            name="hotelID"
            value={form.hotelID}
            onChange={handleChange}
            className="border p-2 w-full"
          >
            <option value="">Select Hotel⬇</option>
            {hotels.map((h) => (
              <option key={h.hotelID} value={h.hotelID}>
                {h.name}
              </option>
            ))}
          </select>
          {errors.hotelID && <p className="text-red-500">{errors.hotelID}</p>}
        </div>
        <div>
          <label className="block">Room Number</label>
          <input
            type="text"
            name="roomNumber"
            value={form.roomNumber}
            onChange={handleChange}
            className="border p-2 w-full"
          />
          {errors.roomNumber && (
            <p className="text-red-500">{errors.roomNumber}</p>
          )}
        </div>

        <div>
          <label className="block">Room Type</label>
          <input
            type="text"
            name="roomType"
            value={form.roomType}
            onChange={handleChange}
            className="border p-2 w-full"
          />
          {errors.roomType && <p className="text-red-500">{errors.roomType}</p>}
        </div>

        <div>
          <label className="block">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className="border p-2 w-full"
          />
        </div>

        <div>
          <label className="block">Capacity</label>
          <input
            type="number"
            name="capacity"
            value={form.capacity}
            onChange={handleChange}
            className="border p-2 w-full"
          />
          {errors.capacity && <p className="text-red-500">{errors.capacity}</p>}
        </div>

        <div>
          <label className="block">Price Per Night</label>
          <input
            type="number"
            name="pricePerNight"
            value={form.pricePerNight}
            onChange={handleChange}
            className="border p-2 w-full"
          />
          {errors.pricePerNight && (
            <p className="text-red-500">{errors.pricePerNight}</p>
          )}
        </div>

        <div>
          <label className="block">Available From</label>
          <input
            type="date"
            name="availableFrom"
            value={form.availableFrom}
            onChange={handleChange}
            className="border p-2 w-full"
          />
        </div>
        <div>
          <label className="block">Available To</label>
          <input
            type="date"
            name="availableTo"
            value={form.availableTo}
            onChange={handleChange}
            className="border p-2 w-full"
          />
          {errors.availableTo && (
            <p className="text-red-500">{errors.availableTo}</p>
          )}
        </div>

        <div>
          <label className="block">Metres</label>
          <input
            type="number"
            name="metres"
            value={form.metres}
            onChange={handleChange}
            className="border p-2 w-full"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          {[
            "ac",
            "bathroom",
            "tv",
            "minibar",
            "desk",
            "sofa",
            "heating",
            "telephone",
          ].map((opt) => (
            <label key={opt} className="flex items-center space-x-2">
              <input
                type="checkbox"
                name={opt}
                checked={form[opt]}
                onChange={handleChange}
              />
              <span>{opt.toUpperCase()}</span>
            </label>
          ))}
        </div>

        <div className="flex justify-end space-x-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-gray-400 text-white rounded"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
