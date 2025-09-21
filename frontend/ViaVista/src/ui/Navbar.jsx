import { FaCreditCard, FaUserShield } from "react-icons/fa";
import { FaBed, FaPlane } from "react-icons/fa6";

import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <ul className=" flex justify-center gap-6 text-white pb-[2rem]">
      <li className="border-white border-2 rounded-full py-4 px-6 text-lg hover:bg-[#0464e3]">
        <NavLink to="/">
          Flights <FaPlane className="inline" />
        </NavLink>
      </li>
      <li className="border-white border-2 rounded-full py-4 px-6  text-lg hover:bg-[#0464e3] ">
        <NavLink to="/hotels">
          Hotels <FaBed className="inline" />
        </NavLink>
      </li>
      <li className="border-white border-2 rounded-full py-4 px-6  text-lg hover:bg-[#0464e3] ">
        <NavLink to="/adminRooms">
          AdminRooms <FaUserShield className="inline" />
        </NavLink>
      </li>
      <li className="border-white border-2 rounded-full py-4 px-6  text-lg hover:bg-[#0464e3] ">
        <NavLink to="/adminHotels">
          AdminHotels <FaUserShield className="inline" />
        </NavLink>
      </li>
      <li className="border-white border-2 rounded-full py-4 px-6  text-lg hover:bg-[#0464e3] ">
        <NavLink to="/adminDashboard">
          HotelsDashboard <FaUserShield className="inline" />
        </NavLink>
      </li>
      <li className="border-white border-2 rounded-full py-4 px-6  text-lg hover:bg-[#0464e3] ">
        <NavLink to="/transactions">
          AdminTransactions <FaCreditCard className="inline" />
        </NavLink>
      </li>
    </ul>
  );
}
