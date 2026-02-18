import React from "react";
import { useState } from "react";
import { assets } from "../assets/assets.js";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext.jsx";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const [state, setState] = useState("Sign Up");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { backendUrl, setIsLoggedIn, getUserData } = useContext(AppContext);

  const submitHandler = async (e) => {
    try {
      e.preventDefault();
      axios.default.withCredentials = true;

      if (state === "Sign Up") {
        const { data } = await axios.post(`${backendUrl}/api/auth/register`, {
          name,
          email,
          password,
        }, { withCredentials: true });
        console.log(data);

        if (data.success) {
          setIsLoggedIn(true);
          getUserData();
          navigate("/");
        } else {
          toast.error(data.error);
        }
      } else {
        const { data } = await axios.post(`${backendUrl}/api/auth/login`, {
          email,
          password,
        }, { withCredentials: true });

        console.log(data);

        if (data.success) {
          setIsLoggedIn(true);
          getUserData();
          navigate("/");
        } else {
          toast.error(data.error);
        }
      }
    } catch (error) {
      console.log(error);
      toast.error(data.error);
    }
  };

  return (
    <>
      <div className="flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-blue-200 to-purple-400">
        <ToastContainer />
        <img
          src={assets.logo}
          alt=""
          className="absolute left-5 sm:left-20 top-5 sm:w-32 cursor-pointer"
          onClick={() => navigate("/")}
        />
        <div className="bg-slate-900 p-10 rounded-lg shadow-lg w-full sm:w-96 text-indigo-300 text-small">
          <h2 className="text-3xl font-semibold text-white text-center mb-3">
            {state === "Sign Up" ? "Create Account" : "Login"}
          </h2>
          <p className="text-center mb-6 text-sm">
            {state === "Sign Up"
              ? "Create your account"
              : "Login to your account"}
          </p>

          <form onSubmit={submitHandler}>
            {state === "Sign Up" && (
              <div className="mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C] text-white">
                <img src={assets.person_icon} alt="" />
                <input
                  className="bg-transparent outline-none"
                  type="text"
                  placeholder="Full Name"
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                  required
                />
              </div>
            )}

            <div className="mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C] text-white">
              <img src={assets.mail_icon} alt="" />
              <input
                className="bg-transparent outline-none"
                type="email"
                placeholder="Email Id"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                name="email"
                required
              />
            </div>

            <div className="mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C] text-white">
              <img src={assets.lock_icon} alt="" />
              <input
                className="bg-transparent outline-none"
                type="password"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                name="password"
                required
              />
            </div>

            <p
              className="mb-4 text-indigo-500 cursor-pointer text-sm"
              onClick={() => navigate("/forgot-password")}
            >
              Forgot Password?
            </p>

            <button className="w-full py-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-900 text-white font-medium">
              {state === "Sign Up" ? "Sign Up" : "Login"}
            </button>
          </form>

          {state === "Sign Up" ? (
            <p className="text-gray-400 text-center text-xs mt-4">
              {" "}
              Already have an account?{" "}
              <span
                className="text-blue-400 cursor-pointer underline"
                onClick={() => setState("Login")}
              >
                Login
              </span>
            </p>
          ) : (
            <p className="text-gray-400 text-center text-xs mt-4">
              {" "}
              Don't have an account?{" "}
              <span
                className="text-blue-400 cursor-pointer underline"
                onClick={() => setState("Sign Up")}
              >
                Sign Up
              </span>
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default Login;
