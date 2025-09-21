import { useEffect, useState } from "react";

export default function useGeocode(address) {
  const [coords, setCoords] = useState(null);

  useEffect(() => {
    if (!address) return;

    async function fetchCoords() {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            address
          )}`
        );
        const data = await res.json();
        if (data && data.length > 0) {
          setCoords({
            lat: parseFloat(data[0].lat),
            lon: parseFloat(data[0].lon),
          });
        }
      } catch (err) {
        console.error("Error geocoding address:", err);
      }
    }

    fetchCoords();
  }, [address]);

  return coords;
}
