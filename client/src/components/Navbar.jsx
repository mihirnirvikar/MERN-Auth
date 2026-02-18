import React from "react";
import { assets } from "../assets/assets.js";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext.jsx";
import axios from "axios";
import { toast } from "react-toastify";

const Navbar = () => {
  const navigate = useNavigate();
  const { userData, backendUrl, setIsLoggedIn, setUserData } =
    useContext(AppContext);

  const logout = async () => {
    try {
        const { data } = await axios.post(`${backendUrl}/api/auth/logout`,{}, { withCredentials: true });
        console.log(data);
        if (data.success) {
          setIsLoggedIn(false);
          setUserData(false);
          navigate("/");
        }
    }catch(error){
        console.log(error)
        toast.error(error.response?.data?.error || "Failed to logout");
    }
  };

  const sendVerificationOtp = async() => {
    try {
      axios.default.withCredentials = true;
      const { data } = await axios.post(`${backendUrl}/api/auth/send-verify-otp`,{}, { withCredentials: true });
      if(data.success){
        toast.success(data.message)
        navigate("/email-verify")
      }else{
        toast.error(data.error)
        navigate("/")
      }      
    } catch (error) {
      console.log(error)
      toast.error(error.response?.data?.error || "Failed to send verification otp");
    }
  }

  return (
    <>
      <div className="w-full flex justify-between items-center p-4 sm:p-6 sm:px-24 absolute top-0 ">
        <img className="w-28 sm:w-32" src={assets.logo} alt="" />
        {userData ? (
          <div className="w-12 h-12 flex justify-center items-center rounded-full bg-black text-white relative group">
            {userData.name[0].toUpperCase()}
            <div className="absolute hidden group-hover:block top-0 right-0 z-10 text-black rounded pt-20">
              <ul className="list-none m-0 p-2 bg-gray-100 text-sm">
                {!userData.isAccountVerified && (
                  <li className="py-1 px-2 hover:bg-gray-200 cursor-pointer" onClick={sendVerificationOtp}>
                    Verify Email
                  </li>
                )}
                <li
                  className="py-1 px-2 hover:bg-gray-200 pr-10"
                  onClick={logout}
                >
                  Logout
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <button
            className="flex items-center gap-2 border border-gray-500 rounded-full px-6 py-2 text-gray-800 hover:bg-gray-100 transition-all"
            onClick={() => navigate("/login")}
          >
            Login <img src={assets.arrow_icon} alt="" />
          </button>
        )}
      </div>
    </>
  );
};

export default Navbar;
