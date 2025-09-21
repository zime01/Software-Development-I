import { BsTelephone } from "react-icons/bs";
import {
  FaBed,
  FaDeskpro,
  FaFan,
  FaGlassMartini,
  FaShower,
  FaSnowflake,
  FaSquare,
  FaTable,
  FaThermometerFull,
  FaTv,
  FaVolumeDown,
  FaVolumeOff,
  FaWifi,
} from "react-icons/fa";
import { FcWiFiLogo } from "react-icons/fc";
import { GiDesk, GiSofa, GiSoundOff } from "react-icons/gi";
import { MdBathroom, MdDashboard, MdWorkspacePremium } from "react-icons/md";
import ReactImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function HotelRoom() {
  const hotelRoom = useSelector((state) => state.hotelRoom.selectedRoom);

  console.log(hotelRoom);

  const imageItems = hotelRoom.roomImages.map((img) => ({
    original: img,
    thumbnail: img,
  }));

  return (
    <div className="bg-[#ecf3fa]">
      <div className="max-w-[75rem]  my-0 mx-auto pt-3">
        <div className="flex gap-8">
          <div className="max-w-[60%]">
            <ReactImageGallery
              items={imageItems}
              showThumbnails={true}
              autoPlay={true}
              showFullscreenButton={true}
              showPlayButton={true}
            />
          </div>

          <div>
            <p className="text-2xl font-bold">{hotelRoom.description}</p>
            <div className="pt-8 h-[31.5rem] flex flex-col justify-between">
              <div className="grid grid-cols-[auto,auto,auto] gap-3">
                {hotelRoom.metres && (
                  <div className="flex items-center gap-2">
                    <MdDashboard className="text-[#0464e3] text-xl" />{" "}
                    <p>{hotelRoom.metres} m2</p>
                  </div>
                )}
                {hotelRoom.ac && (
                  <div className="flex items-center gap-2">
                    <FaSnowflake className="text-[#0464e3]  text-xl" />{" "}
                    <p>Air conditioning</p>
                  </div>
                )}
                {hotelRoom.bathroom && (
                  <div className="flex items-center gap-2">
                    <FaShower className="text-[#0464e3]  text-xl" />{" "}
                    <p>Private bathroom</p>
                  </div>
                )}
                {hotelRoom.tv && (
                  <div className="flex items-center gap-2">
                    <FaTv className="text-[#0464e3]  text-xl" /> <p>TV</p>
                  </div>
                )}
                {hotelRoom.minibar && (
                  <div className="flex items-center gap-2">
                    <FaGlassMartini className="text-[#0464e3]  text-xl" />
                    <p>Minibar</p>
                  </div>
                )}
                {hotelRoom.desk && (
                  <div className="flex items-center gap-2">
                    <GiDesk className="text-[#0464e3]  text-xl" /> <p>Desk</p>
                  </div>
                )}
                {hotelRoom.sofa && (
                  <div className="flex items-center gap-2">
                    <GiSofa className="text-[#0464e3]  text-xl" />
                    <p>Sofa</p>
                  </div>
                )}
                {hotelRoom.heating && (
                  <div className="flex items-center gap-2">
                    <FaThermometerFull className="text-[#0464e3]  text-xl" />
                    <p>Heating</p>
                  </div>
                )}
                {hotelRoom.telephone && (
                  <div className="flex items-center gap-2">
                    <BsTelephone className="text-[#0464e3]  text-xl" />
                    <p>Telephone</p>
                  </div>
                )}
              </div>
              <div className="pb-10">
                <div className="flex justify-between">
                  <p className="text-xl font-bold">Price per night</p>
                  <p className="text-3xl font-bold">
                    {hotelRoom.pricePerNight} $
                  </p>
                </div>
                <div className="flex justify-end mt-8">
                  <Link to="/hotelReservation">
                    <button className="text-xl font-bold  text-white bg-[#0464e3] py-2 px-4 rounded ">
                      Reserve
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
