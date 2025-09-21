import { HiLocationMarker, HiStar, HiWifi } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import ReactImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";
import {
  FaCocktail,
  FaConciergeBell,
  FaParking,
  FaSpa,
  FaSwimmer,
  FaUtensils,
  FaWheelchair,
} from "react-icons/fa";
import { FaShuttleVan } from "react-icons/fa";
import { Form, Link } from "react-router-dom";
import { setSelectedRoom } from "./hotelRoomSlice";
import { useEffect, useState } from "react";

//  Leaflet importi
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import useGeocode from "../services/useGeocode";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export default function Hotel() {
  const hotel = useSelector((state) => state.hotel.selectedHotel);

  const dispatch = useDispatch();

  const hotelID = hotel.hotelID;

  console.log(hotelID);

  console.log(hotel);

  const [rating, setRating] = useState();

  const [comment, setComment] = useState();
  console.log(rating, comment);

  const [reviews, setReviews] = useState([]);

  const coords = useGeocode(hotel.address);
  console.log(coords);

  const imageItems = hotel.images.map((img) => ({
    original: img,
    thumbnail: img,
  }));

  useEffect(() => {
    async function fetchReviews() {
      await fetch(
        `http://localhost:5028/api/ReviewsGetReviewsByHotel?hotelId=${hotelID}`
      )
        .then((res) => {
          if (!res.ok) {
            throw new Error(`HTTP Error! Status: ${res.status}`);
          }
          return res.json();
        })
        .then((data) => {
          console.log("Reviews for hotel: ", data);
          setReviews(data);
        })
        .catch((err) => {
          console.error("Error fetching reviews: ", err);
        });
    }
    fetchReviews();
  }, [hotelID]);

  console.log(reviews);

  async function createReview() {
    if (!rating || !comment) {
      alert("If you want to create review you need to fill rating and comment");
    }
    try {
      const res = await fetch("http://localhost:5028/api/ReviewsCreateReview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userID: 1,
          hotelID: hotel.hotelID,
          rating: rating,
          comment: comment,
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! Status : ${res.status}`);
      }

      const result = await res.json();
      console.log("Succesfull", result);
      const newReview = {
        reviewID: result.reviewID,
        userID: 1,
        rating: rating,
        comment: comment,
      };

      setReviews((previousRevs) => [...previousRevs, newReview]);

      setRating("");
      setComment("");
    } catch (error) {
      console.error("Error while calling API", error);
    }
  }

  function handleScroll(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="bg-[#ecf3fa]">
      <div className=" max-w-[75rem]  my-0 mx-auto pt-3">
        <div className="flex justify-around items-center my-2  ">
          <button
            onClick={() => {
              handleScroll("overview");
            }}
            className="text-lg hover:text-[#0464e3] hover:border-b-2 hover:border-[#0464e3] transition-all duration-100 border-b-2 border-transparent"
          >
            Overview
          </button>
          <button
            onClick={() => {
              handleScroll("prices");
            }}
            className="text-lg hover:text-[#0464e3] hover:border-b-2 hover:border-[#0464e3] transition-all duration-100 border-b-2 border-transparent"
          >
            Prices
          </button>
          <button
            onClick={() => {
              handleScroll("reviews");
            }}
            className="text-lg hover:text-[#0464e3] hover:border-b-2 hover:border-[#0464e3] transition-all duration-100 border-b-2 border-transparent"
          >
            Guest reviews
          </button>
        </div>
        <div className="flex  mt-8">
          {Array.from({ length: hotel.stars }, (_, index) => (
            <HiStar
              key={index}
              className={` ${
                index < hotel.stars ? "text-yellow-500" : "text-gray-500"
              } `}
            />
          ))}
        </div>
        <p className="mt-2 text-2xl font-bold">{hotel.name}</p>
        <div className="mt-2 flex items-center gap-2">
          <HiLocationMarker className=" text-blue-500" /> <p>{hotel.address}</p>
        </div>
        <div className=" mt-10" id="overview">
          <ReactImageGallery
            items={imageItems}
            showThumbnails={true}
            autoPlay={true}
            showFullscreenButton={true}
            showPlayButton={true}
          />
        </div>
        <div className="mt-6 h-[400px] w-full">
          {coords ? (
            <MapContainer
              center={[coords.lat, coords.lon]}
              zoom={15}
              style={{ height: "100%", width: "100%" }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
              />
              <Marker position={[coords.lat, coords.lon]}>
                <Popup>
                  <p className="font-bold">{hotel.name}</p>
                  <p>{hotel.address}</p>
                </Popup>
              </Marker>
            </MapContainer>
          ) : (
            <p>Loading map...</p>
          )}
        </div>
        <div className="pt-16 flex gap-10">
          <p className="max-w-[60%]">{hotel.description}</p>
          <div className="grid grid-cols-[auto,auto,auto] gap-2">
            {hotel.pool && (
              <div className="flex items-center gap-2">
                <FaSwimmer className="text-[#0464e3]" /> <p>Swimming pool</p>
              </div>
            )}

            {hotel.shuttle && (
              <div className="flex items-center gap-2">
                <FaShuttleVan className="text-[#0464e3]" />{" "}
                <p>Airport shuttle</p>
              </div>
            )}
            {hotel.spa && (
              <div className="flex items-center gap-2">
                <FaSpa className="text-[#0464e3]" /> <p>Spa</p>
              </div>
            )}
            {hotel.disabledGuests && (
              <div className="flex items-center gap-2">
                <FaWheelchair className="text-[#0464e3]" />{" "}
                <p>For disabled guests</p>
              </div>
            )}
            {hotel.roomService && (
              <div className="flex items-center gap-2">
                <FaConciergeBell className="text-[#0464e3]" />{" "}
                <p>Room service</p>
              </div>
            )}
            {hotel.wifi && (
              <div className="flex items-center gap-2">
                <HiWifi className="text-[#0464e3]" /> <p>Wifi</p>
              </div>
            )}
            {hotel.restaurant && (
              <div className="flex items-center gap-2">
                <FaUtensils className="text-[#0464e3]" /> <p>Restaurant</p>
              </div>
            )}
            {hotel.parking && (
              <div className="flex items-center gap-2">
                <FaParking className="text-[#0464e3]" /> <p>Free parking</p>
              </div>
            )}
            {hotel.bar && (
              <div className="flex items-center gap-2">
                <FaCocktail className="text-[#0464e3]" /> <p>Bar</p>
              </div>
            )}
          </div>
        </div>

        <p className="pt-20 text-3xl font-bold">Availability</p>

        <div
          id="prices"
          className="pt-20 grid grid-cols-[1fr,1fr] gap-[18rem] pb-12 px-12 text-white"
        >
          {hotel.hotelRooms.map((room) => (
            <div
              className="bg-[#003262] border-[1px] rounded-3xl"
              key={room.roomID}
            >
              <div className="flex justify-around py-8 ">
                <p className="text-xl font-bold">{room.description}</p>
                <p className="text-xl">
                  Price:{" "}
                  <span className="text-2xl font-bold">
                    {room.pricePerNight}$
                  </span>
                </p>
              </div>
              <div className="flex text-xl justify-around py-8">
                <p>Room type: {room.roomType}</p>
                <p>Capacity: {room.capacity}</p>
              </div>
              <div className="flex justify-center pt-28 pb-8">
                <Link
                  to="/hotels/hotel/:hotelId/room"
                  onClick={() => {
                    dispatch(setSelectedRoom(room));
                  }}
                >
                  <button className="bg-[#0464e3] text-xl font-bold  py-4 px-12 rounded-2xl ">
                    Select
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div id="reviews" className="pt-10 pb-12">
          <p className="text-2xl font-bold ">Guest reviews</p>
          <div className="pt-10 grid grid-cols-3 gap-4">
            {reviews.map((r) => (
              <div className="border-2 rounded-lg bg-white" key={r.reviewID}>
                <p className="font-bold p-3 ">{r.firstName}</p>
                <p className="px-3 font-bold text-2xl text-[#0464e3]">
                  {r.rating}
                </p>
                <p className="p-3">{r.comment}</p>
              </div>
            ))}
          </div>
          <Form>
            <p className="text-lg pt-8">
              If you enjoyed your stay with us, we'd love to hear your thoughts!
              Please consider leaving a review.
            </p>
            <div className="flex gap-20">
              <div className="flex items-center gap-10 pt-5">
                <label className="text-lg" htmlFor="rating">
                  Rating
                </label>
                <input
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                  id="rating"
                  type="number"
                  min="0.0"
                  max="10.0"
                  step="0.1"
                  className="outline-none p-2"
                />
              </div>
              <div className="flex items-center gap-10 pt-5">
                <label className="text-lg" htmlFor="comment">
                  Comment
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  id="comment"
                  className="outline-none p-2 h-[8rem] w-[40rem]  text-left align-text-top box-border"
                ></textarea>
              </div>
            </div>
            <div className="mt-12 flex justify-end">
              <button
                className="py-3 px-8 rounded bg-[#0464e3] text-white text-xl font-bold"
                onClick={createReview}
              >
                Create review
              </button>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
}
