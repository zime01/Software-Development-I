import { differenceInDays, format } from "date-fns";
import { useState } from "react";
import { HiLocationMarker, HiStar } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom"; // ✅
import { Form } from "react-router-dom";
import { setSelectedUserID } from "./userIDSlice";

export default function HotelReservation() {
  const dispatch = useDispatch();
  const navigate = useNavigate(); // ✅ inicijalizacija

  const hotel = useSelector((state) => state.hotel.selectedHotel);
  const hotelRoom = useSelector((state) => state.hotelRoom.selectedRoom);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const [user, setUser] = useState();

  const checkIn = useSelector((state) => state.dates.checkIn);
  const checkOut = useSelector((state) => state.dates.checkOut);

  function validateForm() {
    let newErrors = {};

    if (
      !firstName.trim() ||
      firstName.length < 2 ||
      !/^[A-Za-z]+$/.test(firstName)
    ) {
      newErrors.firstName = "First name must contain at least 2 letters.";
    }

    if (
      !lastName.trim() ||
      lastName.length < 2 ||
      !/^[A-Za-z]+$/.test(lastName)
    ) {
      newErrors.lastName = "Last name must contain at least 2 letters.";
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleReservation(e) {
    e.preventDefault();

    if (!validateForm()) return;

    const requestBody = {
      roomID: hotelRoom.roomID,
      checkInDate: checkIn,
      checkOutDate: checkOut,
      firstName,
      lastName,
      email,
    };

    try {
      const response = await fetch(
        "http://localhost:5028/api/HotelsCreateReservation",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(requestBody),
        }
      );

      if (!response.ok) {
        const error = await response.text();
        alert(`Error: ${error}`);
        return;
      }

      const data = await response.json();
      const user = data.user;
      setUser(user);
      dispatch(setSelectedUserID(user.userID));

      alert(
        `Succesfully created reservation from ${checkIn} to ${checkOut} for ${firstName} ${lastName}`
      );

      // ✅ Programatska navigacija sa stvarnim hotelID
      navigate(`/hotels/hotel/${hotel.hotelID}/room/payment`);
    } catch (error) {
      console.error("Error creating reservation: ", error);
      alert("An error occured. Please try again");
    }
  }

  return (
    <div className="bg-[#ecf3fa]">
      <div className="max-w-[75rem]  my-0 mx-auto pt-3">
        <div className="flex gap-8">
          {/* LEFT - Booking summary */}
          <div className="w-[30%]">
            <div className="border-[1px] border-[#0464e3]">
              <p className="bg-[rgba(4,101,227,0.6)] py-2 px-4 border-b-[1px] border-[#0464e3] font-bold">
                Your booking details
              </p>
              <div className="bg-white">
                <div className="p-2">
                  <p className="font-bold">Check-in:</p>
                  <p>{format(checkIn, "eeee dd MMMM yyyy")} </p>
                </div>
                <div className="p-2">
                  <p className="font-bold">Check-out:</p>
                  <p>{format(checkOut, "eeee dd MMMM yyyy")} </p>
                </div>
                <div className="p-2">
                  <p className="font-bold">Total length of stay:</p>
                  <p>{differenceInDays(checkOut, checkIn)} night </p>
                </div>
              </div>
            </div>
            <div className="border-[1px] border-[#0464e3] mt-6">
              <p className="bg-[rgba(4,101,227,0.6)] py-2 px-4 border-b-[1px] border-[#0464e3] font-bold">
                Price summary
              </p>
              <div className="bg-white">
                <div className="p-2">
                  <p className="font-bold text-[#003262]">You will pay</p>
                  <div className="flex justify-between">
                    <p>
                      USD {hotelRoom.pricePerNight} x{" "}
                      {differenceInDays(checkOut, checkIn)} night{" "}
                    </p>
                    <p>
                      USD{" "}
                      {hotelRoom.pricePerNight *
                        differenceInDays(checkOut, checkIn)}
                      $
                    </p>
                  </div>
                  <p className="text-sm mt-2">Includes taxes and charges</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT - Reservation form */}
          <div className="">
            <div className="flex gap-4">
              <div className="w-[30%]">
                <div>
                  <img src={hotel.images[0]} />
                </div>
              </div>
              <div>
                <p className="text-2xl font-bold">{hotel.name}</p>
                <div className="flex  mt-1 text-sm">
                  {Array.from({ length: hotel.stars }, (_, index) => (
                    <HiStar
                      key={index}
                      className={` ${
                        index < hotel.stars
                          ? "text-yellow-500"
                          : "text-gray-500"
                      } `}
                    />
                  ))}
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <HiLocationMarker className=" text-blue-500" />{" "}
                  <p>{hotel.address}</p>
                </div>
              </div>
            </div>
            <div className="bg-[rgba(4,101,227,0.6)] mt-8 rounded">
              <Form>
                <div className="flex pt-2">
                  <div className="p-2">
                    <label className="block">
                      First name <span className="text-orange-400">*</span>
                    </label>
                    <input
                      className="px-4 py-1"
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                    {errors.firstName && (
                      <p className="text-red-500 text-sm">{errors.firstName}</p>
                    )}
                  </div>
                  <div className="p-2">
                    <label className="block">
                      Last name <span className="text-orange-400">*</span>
                    </label>
                    <input
                      className="px-4 py-1"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                    {errors.lastName && (
                      <p className="text-red-500 text-sm">{errors.lastName}</p>
                    )}
                  </div>
                </div>
                <div className="p-2">
                  <label className="block">
                    Email <span className="text-orange-400">*</span>
                  </label>
                  <input
                    className="px-4 py-1"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm">{errors.email}</p>
                  )}
                </div>
                <p className="px-2 py-8 text-xl ">{hotelRoom.description}</p>
                <div className="flex justify-end ">
                  {/* ✅ Maknuli Link, samo button */}
                  <button
                    onClick={handleReservation}
                    className="py-2 px-8 m-4 border-2 rounded border-[#003262] text-white bg-[#0464e3]"
                  >
                    Next
                  </button>
                </div>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
