import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function OauthSuccess() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const firstName = params.get("firstName");
    const email = params.get("email");

    if (firstName && email) {
      localStorage.setItem("user", JSON.stringify({ firstName, email }));
      navigate("/");
    } else {
      navigate("/login");
    }
  }, [location, navigate]);

  return <div className="text-center mt-10">Logging you in...</div>;
}
