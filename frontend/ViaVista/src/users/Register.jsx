import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import ReCAPTCHA from "react-google-recaptcha";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Register() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    birthDate: "",
  });

  const [focused, setFocused] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [captchaValue, setCaptchaValue] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBlur = (e) => {
    setFocused({ ...focused, [e.target.name]: true });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isoDate = form.birthDate ? form.birthDate.toISOString() : null;

    const dataToSend = {
      ...form,
      birthDate: isoDate,
      captchaToken: captchaValue,
    };
    if (!captchaValue) {
      alert("Please complete the CAPTCHA.");
      return;
    }
    try {
      await axios.post("http://localhost:5028/api/users/register", dataToSend);
      alert("Registration successful!");
      navigate("/login");
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Registration failed: " + JSON.stringify(err.response?.data));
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
          Register
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4 text-[15px]">
          {/* First + Last Name in a row */}
          <div className="flex gap-4">
            <div className="w-1/2">
              <label
                htmlFor="firstName"
                className="block mb-1 text-sm text-black"
              >
                First Name
              </label>
              <input
                type="text"
                name="firstName"
                id="firstName"
                placeholder="First Name"
                value={form.firstName}
                onChange={handleChange}
                onBlur={handleBlur}
                required
                className={inputClass("firstName")}
              />
            </div>
            <div className="w-1/2">
              <label
                htmlFor="lastName"
                className="block mb-1 text-sm text-black"
              >
                Last Name
              </label>
              <input
                type="text"
                name="lastName"
                id="lastName"
                placeholder="Last Name"
                value={form.lastName}
                onChange={handleChange}
                onBlur={handleBlur}
                required
                className={inputClass("lastName")}
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block mb-1 text-sm text-black">
              Email
            </label>
            <input
              type="email"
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
              minLength={6}
              className={inputClass("password")}
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-[38px] cursor-pointer text-[#003262]"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <div>
            <label htmlFor="phone" className="block mb-1 text-sm text-black">
              Phone
            </label>
            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass("phone")}
            />
          </div>

          <div>
            <label htmlFor="address" className="block mb-1 text-sm text-black">
              Address
            </label>
            <input
              type="text"
              name="address"
              placeholder="Address"
              value={form.address}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass("address")}
            />
          </div>

          <div>
            <label
              htmlFor="birthDate"
              className="block mb-1 text-sm text-black"
            >
              Birth Date
            </label>
            <DatePicker
              selected={form.birthDate ? new Date(form.birthDate) : null}
              onChange={(date) => {
                setForm({ ...form, birthDate: date });
                setFocused({ ...focused, birthDate: true });
              }}
              placeholderText="dd/mm/yyyy"
              dateFormat="dd/MM/yyyy"
              className={inputClass("birthDate")}
              showMonthDropdown
              showYearDropdown
              dropdownMode="select"
              maxDate={new Date()}
              required
            />
          </div>
          <div className="mb-4 flex justify-center">
            <ReCAPTCHA
              sitekey="6LeJKXErAAAAAF7HLTDzFoA214ADlL1tr1pk5Dwu"
              onChange={(value) => setCaptchaValue(value)}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 bg-[#003262] text-white text-lg font-semibold rounded-md hover:bg-[#00264d] transition duration-200"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
