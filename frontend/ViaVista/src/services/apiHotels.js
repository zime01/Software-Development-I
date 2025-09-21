import axios from "axios";

export async function getAllHotels(page = 1, pageSize = 5) {
  try {
    const res = await axios.get("http://localhost:5028/api/HotelsGetAll", {
      params: { pageNumber: page, pageSize },
    });
    return res.data;
  } catch (error) {
    console.error("Error fetching hotels", error);
  }
}

export async function getALLHotels() {
  const res = await fetch("http://localhost:5028/api/HotelsGetAllHotels");
  if (!res.ok) throw new Error("Failed to fetch hotels");
  return await res.json();
}

export async function createHotel(hotel) {
  const res = await fetch("http://localhost:5028/api/HotelsCreate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(hotel),
  });
  if (!res.ok) throw new Error("Failed to create hotel");
  return await res.json();
}

export async function updateHotel(id, hotel) {
  const res = await fetch(`${"http://localhost:5028/api/HotelsUpdate"}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(hotel),
  });
  if (!res.ok) throw new Error("Failed to update hotel");
  return await res.json();
}

export async function deleteHotel(id) {
  const res = await fetch(`${"http://localhost:5028/api/HotelsDelete"}/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete hotel");
}
