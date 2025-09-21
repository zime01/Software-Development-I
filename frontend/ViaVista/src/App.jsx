import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./ui/AppLayout";
import Register from "./users/Register";
import Login from "./users/Login";
import OauthSuccess from "./users/OAuthSuccess";
import HomePageFlights from "./flights/HomePageFlights";
import SearchHotels, { loader as hotelsLoader } from "./hotels/SearchHotels";
import Hotel from "./hotels/Hotel";
import HotelRoom from "./hotels/HotelRoom";
import HotelReservation from "./hotels/HotelReservation";
import Payment from "./payment/Payment";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import Transactions, {
  loader as transactionLoader,
} from "./transactions/Transactions";
import AdminRoomsPanel from "./rooms/adminRoomsPanel";
import AdminHotels from "./hotels/AdminHotelsPanel";
import Dashboard from "./hotels/Dashboard";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <HomePageFlights /> },
      { path: "/register", element: <Register /> },
      { path: "/login", element: <Login /> },
      { path: "/oauth-success", element: <OauthSuccess /> },
      {
        path: "/hotels",
        element: <SearchHotels />,
        loader: hotelsLoader,
        hydrateFallbackElement: <div>Loading...</div>,
      },

      {
        path: "/adminHotels",
        element: <AdminHotels />,
        hydrateFallbackElement: <div>Loading...</div>,
      },
      {
        path: "/adminRooms",
        element: <AdminRoomsPanel />,
        hydrateFallbackElement: <div>Loading...</div>,
      },
      {
        path: "/adminDashboard",
        element: <Dashboard />,
        hydrateFallbackElement: <div>Loading...</div>,
      },
      {
        path: "/hotels/hotel/:hotelId",
        element: <Hotel />,
      },
      { path: "/hotels/hotel/:hotelId/room", element: <HotelRoom /> },
      { path: "/hotelReservation", element: <HotelReservation /> },
      { path: "/hotels/hotel/:hotelId/room/payment", element: <Payment /> },
      {
        path: "/transactions",
        element: <Transactions />,
        loader: transactionLoader,
      },
    ],
  },
]);
const stripePromise = loadStripe(
  "pk_test_51QZ8FxKH5av5GhJI2G02GXIaCml8epgY98WnYBZ8lH0s4HR4MwPLnO5wIEpe0z3lR12OPgOvzCtETkO3wH5xsrxo006dxV0Xvt"
);
//<div className="bg-[#003262]"></div>;
export default function App() {
  return (
    <Elements stripe={stripePromise}>
      {" "}
      <RouterProvider router={router} />{" "}
    </Elements>
  );
}
