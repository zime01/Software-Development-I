import { GiPalmTree } from "react-icons/gi";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ProfilePictureUpload from "../users/ProfilePictureUpload";

export default function Header() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // učitaj usera iz localStorage na load
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    // event listeneri
    const handleLogout = () => setUser(null);
    const handleProfileUpdate = (e) => {
      setUser((prev) => {
        if (!prev) return null;
        return { ...prev, profilePictureUrl: e.detail };
      });
      // update u localStorage
      const stored = localStorage.getItem("user");
      if (stored) {
        const parsed = JSON.parse(stored);
        parsed.profilePictureUrl = e.detail;
        localStorage.setItem("user", JSON.stringify(parsed));
      }
    };
    const handleUserLogin = (e) => setUser(e.detail);

    window.addEventListener("logout", handleLogout);
    window.addEventListener("profilePictureUpdated", handleProfileUpdate);
    window.addEventListener("userLoggedIn", handleUserLogin);

    return () => {
      window.removeEventListener("logout", handleLogout);
      window.removeEventListener("profilePictureUpdated", handleProfileUpdate);
      window.removeEventListener("userLoggedIn", handleUserLogin);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    window.dispatchEvent(new Event("logout"));
    navigate("/login");
  };

  return (
    <div className="py-7 flex justify-between items-center">
      <div className="flex gap-3 items-center">
        <GiPalmTree className="inline w-[24px] h-[24px] fill-white" />
        <p className="text-2xl font-bold text-white">ViaVista</p>
      </div>

      <div className="flex gap-4 items-center text-white">
        {user ? (
          <>
            <p className="font-semibold text-lg">{user.firstName}</p>
            <ProfilePictureUpload initialUrl={user?.profilePictureUrl} />
            <button
              onClick={handleLogout}
              className="bg-white text-[#003262] font-semibold px-3 py-1 rounded hover:bg-gray-100 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:underline">
              Log in
            </Link>
            <Link to="/register" className="hover:underline">
              Register
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
