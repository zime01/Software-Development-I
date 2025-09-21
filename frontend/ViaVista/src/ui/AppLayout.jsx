import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Header from "./Header";

export default function AppLayout() {
  return (
    <div className="">
      <div className="bg-[#003262]">
        <div className="max-w-[75rem]  my-0 mx-auto ">
          <Header />
          <Navbar />
        </div>
      </div>
      <div className="">
        <Outlet />
      </div>
    </div>
  );
}
