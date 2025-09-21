import { useState, useEffect } from "react";
import { createHotel, updateHotel } from "../services/apiHotels";
import axios from "axios";

export default function HotelForm({ hotel, onClose, onSaved }) {
  const [form, setForm] = useState({
    hotelID: hotel?.hotelID || 0,
    name: hotel?.name || "",
    address: hotel?.address || "",
    stars: hotel?.stars || 1,
    description: hotel?.description || "",
    contactPhone: hotel?.contactPhone || "",
    email: hotel?.email || "",
    images: [],
    cityID: hotel?.cityID || 0,
  });

  const [loading, setLoading] = useState(false);
  const [cities, setCities] = useState([]);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.description.trim())
      newErrors.description = "Description is required";
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.cityID || form.cityID === 0)
      newErrors.cityID = "City is required";

    if (!form.stars || form.stars < 1 || form.stars > 5) {
      newErrors.stars = "Stars must be between 1 and 5";
    }

    if (!form.contactPhone.trim()) {
      newErrors.contactPhone = "Contact phone is required";
    } else if (!/^\+?[0-9\s-]{7,15}$/.test(form.contactPhone)) {
      newErrors.contactPhone = "Invalid phone format";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!form.images || form.images.length === 0 || !form.images[0].trim()) {
      newErrors.images = "At least one Image URL is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5028/api/CitiesGetAllCities"
        );
        setCities(res.data);
      } catch (err) {
        console.error("Error fetching cities", err);
      }
    };
    fetchCities();
  }, []);

  useEffect(() => {
    if (hotel) {
      setForm({
        name: hotel.name || "",
        address: hotel.address || "",
        stars: hotel.stars || 1,
        description: hotel.description || "",
        contactPhone: hotel.contactPhone || "",
        email: hotel.email || "",
        images: hotel.images && hotel.images.length > 0 ? hotel.images : [""],
        cityID: hotel.cityID || 0,
      });
    } else {
      setForm({
        hotelID: 0,
        name: "",
        address: "",
        stars: 1,
        description: "",
        contactPhone: "",
        email: "",
        images: [],
        cityID: 0,
      });
    }
  }, [hotel]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "stars" || name === "cityID" ? parseInt(value) : value,
    }));
  };
  const handleImageChange = (index, value) => {
    const newImages = [...form.images];
    newImages[index] = value;
    setForm({ ...form, images: newImages });
  };

  const addImageField = () => {
    setForm({ ...form, images: [...form.images, ""] });
  };

  const removeImageField = (index) => {
    const newImages = [...form.images];
    newImages.splice(index, 1);
    setForm({ ...form, images: newImages });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const dto = {
        Name: form.name,
        Address: form.address,

        Stars: form.stars,
        Description: form.description,
        ContactPhone: form.contactPhone,
        Email: form.email,
        Images: form.images.filter((url) => url.trim() !== ""),
        CityID: form.cityID,
      };

      if (hotel) {
        await updateHotel(hotel.hotelID, dto);
      } else {
        await createHotel(dto);
      }

      onSaved();
      onClose();
    } catch (err) {
      console.error("Error saving hotel", err);
      alert("Failed to save hotel.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold mb-4">
        {form.hotelID ? "Edit Hotel" : "Add Hotel"}
      </h2>
      <form
        onSubmit={handleSubmit}
        className="space-y-4 max-h-[70vh] overflow-y-auto pr-2"
      >
        <div>
          <label className="block">Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="border p-2 w-full"
            required
          />
        </div>
        <div>
          <label className="block">Address</label>
          <input
            type="text"
            name="address"
            value={form.address}
            onChange={handleChange}
            className="border p-2 w-full"
            required
          />
        </div>
        <div>
          <label className="block">Stars</label>
          <input
            type="number"
            name="stars"
            value={form.stars}
            onChange={handleChange}
            className="border p-2 w-full"
            min="1"
            max="5"
          />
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
          <label className="block">City</label>
          <select
            name="cityID"
            value={form.cityID}
            onChange={handleChange}
            className="border p-2 w-full"
          >
            <option value="">Select City⬇</option>
            {cities.map((c) => (
              <option key={c.cityID} value={c.cityID}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block">Contact Phone</label>
          <input
            type="text"
            name="contactPhone"
            value={form.contactPhone}
            onChange={handleChange}
            className="border p-2 w-full"
          />
        </div>
        <div>
          <label className="block">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="border p-2 w-full"
          />
        </div>
        <div>
          <label className="block mb-2 font-medium">Images (URLs)</label>
          {form.images.map((img, index) => (
            <div key={index} className="flex items-center gap-2 mb-2">
              <input
                type="text"
                value={img}
                onChange={(e) => handleImageChange(index, e.target.value)}
                placeholder="https://example.com/image.jpg"
                className="border p-2 w-full"
              />
              {form.images.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeImageField(index)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  X
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addImageField}
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >
            + Add Image
          </button>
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
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
}
