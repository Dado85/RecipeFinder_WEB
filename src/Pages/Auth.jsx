import React, { useState } from "react";
import Container from "../Components/Container";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { BASE_URL } from "../utils/constant";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
const Auth = () => {
  const [formData, setformData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isLogin, setIsLogin] = useState(true);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleChnage = (e) => {
    const { name, value } = e.target;
    setformData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = async (status) => {
    status === "login" ? "login" : "signup";
    const payload =
      status === "login"
        ? { emailId: formData.email, password: formData.password }
        : {
            name: formData.name,
            emailId: formData.email,
            password: formData.password,
          };

    try {
      const res = await axios.post(BASE_URL + "auth/" + status, payload, {
        withCredentials: true,
      });
      dispatch(addUser(res.data.data));
      if (status === "signup") {
        setIsLogin(true);
      }
      if (status === "login") {
        navigate("/profile");
      }
    } catch (error) {
      console.error(error.response.data.message);
      setError(error.response.data.message);
    }
  };

  return (
    <Container>
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-center text-2xl font-semibold text-gray-900">
            {isLogin ? "Login" : "Signup"}
          </h2>
          {isLogin ? (
            <div className="flex flex-col gap-4">
              <input
                type="text"
                name="email"
                value={formData.email}
                onChange={handleChnage}
                placeholder="Enter your email"
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:outline-none"
              />

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChnage}
                placeholder="Enter your password"
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:outline-none"
              />
              {error && <p className="text-red-500 p-2">{error}</p>}
              <button
                className="mt-2 w-full rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-800"
                onClick={() => handleSubmit("login")}
              >
                Login
              </button>

              <Link
                className="text-center text-blue-500"
                onClick={() => setIsLogin(!isLogin)}
              >
                Dont have an account please create an Account
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChnage}
                placeholder="Enter your Name"
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:outline-none"
              />
              <input
                type="text"
                name="email"
                value={formData.email}
                onChange={handleChnage}
                placeholder="Enter your email"
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:outline-none"
              />

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChnage}
                placeholder="Enter your password"
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:outline-none"
              />

              <button
                className="mt-2 w-full rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-800"
                onClick={() => handleSubmit("signup")}
              >
                Continue
              </button>
              <Link
                className="text-center text-blue-500"
                onClick={() => setIsLogin(!isLogin)}
              >
                already have an account please Login!
              </Link>
            </div>
          )}
        </div>
      </div>
    </Container>
  );
};

export default Auth;
