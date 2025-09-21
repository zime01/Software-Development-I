import { useState } from "react";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [focused, setFocused] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBlur = (e) => {
    setFocused({ ...focused, [e.target.name]: true });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5028/api/users/login",
        form,
        { withCredentials: true }
      );
      console.log("Login response:", res.data);
      const user = res.data.user;

      // ⚡ Provjeri da li ima profilnu
      console.log("Logged in user:", user);

      localStorage.setItem("user", JSON.stringify(user));
      console.log("Stored user in localStorage:", localStorage.getItem("user"));
      // Dispatch da Header odmah update-a ime i sliku
      window.dispatchEvent(new CustomEvent("userLoggedIn", { detail: user }));

      alert("Login successful!");
      navigate("/"); // redirect
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Login failed.");
    }
  };

  const inputClass = (name) =>
    `w-full px-3 py-2 rounded-md border bg-gray-100 text-black transition duration-150 outline-none
    ${focused[name] ? "bg-[#e6f0ff] border-[#003262]" : "border-[#003262]"}
    focus:ring-2 focus:ring-[#003262]`;

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-[#003262]">
          Log In
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4 text-[15px]">
          <div>
            <label htmlFor="email" className="block mb-1 text-sm text-black">
              Email
            </label>
            <input
              type="text"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              className={inputClass("email")}
            />
          </div>

          <div className="relative">
            <label htmlFor="password" className="block mb-1 text-sm text-black">
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              className={inputClass("password")}
            />

            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-[38px] cursor-pointer text-[#003262]"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <a
            onClick={async () => {
              window.location.href =
                "http://localhost:5028/api/users/signin-google";
            }}
            className="bg-red-500 text-white px-4 py-2 rounded-md block text-center mt-4"
          >
            Sign in with Google
          </a>
          <a
            href="http://localhost:5028/api/users/signin-facebook"
            className="bg-blue-600 text-white px-4 py-2 rounded-md block text-center mt-2"
          >
            Sign in with Facebook
          </a>
          <a
            href="http://localhost:5028/api/users/signin-github"
            className="bg-gray-800 text-white px-4 py-2 rounded-md block text-center mt-2"
          >
            Sign in with GitHub
          </a>

          <button
            type="submit"
            className="w-full py-3 px-4 bg-[#003262] text-white text-lg font-semibold rounded-md hover:bg-[#00264d] transition duration-200"
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
