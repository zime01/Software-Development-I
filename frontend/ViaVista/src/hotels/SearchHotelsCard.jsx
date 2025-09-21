import { HiStar } from "react-icons/hi";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { setSelectedHotel } from "./hotelSlice";

export default function SearchHotelsCard({ hotel }) {
  const dispatch = useDispatch();

  function handleClick() {
    console.log("dispatching hotel", hotel);
    dispatch(setSelectedHotel(hotel));
  }
  return (
    <Link to={`/hotels/hotel/${hotel.hotelID}`} onClick={handleClick}>
      <div className="bg-white max-w-[75rem]  my-0 mx-auto  grid grid-cols-[2fr,3fr,2fr] mt-4  mb-[2rem] border-[1px] rounded">
        <div>
          <img src={hotel.images[0]} className="w-full h-[15.75rem] " />
        </div>
        <div className="p-3 border-r-[1px] border-[#777]">
          <p className="text-3xl">{hotel.name}</p>
          <div className="flex text-xl pt-1">
            {Array.from({ length: hotel.stars }, (_, index) => (
              <HiStar
                key={index}
                className={` ${
                  index < hotel.stars ? "text-yellow-500" : "text-gray-500"
                } `}
              />
            ))}
          </div>
          <div className="flex justify-between mt-28">
            <div>
              <p className="text-2xl">{hotel.cityName}</p>
              <p>{hotel.address}</p>
            </div>
            <div>
              <p>{hotel.contactPhone}</p>
              <p>{hotel.email}</p>
            </div>
          </div>
        </div>
        <div className="content-center justify-self-center">
          <p className="text-3xl font-bold">{hotel.averageRoomsPrice} $</p>
          <span> a night</span>
        </div>
      </div>
    </Link>
  );
}
