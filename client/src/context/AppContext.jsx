import { createContext } from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const AppContext = createContext();

export const AppContextProvider = (props) => {

    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const [isLoggedIn, setIsLoggedIn] = useState(null);
    const [userData, setUserData] = useState(false);

    const getAuthState = async() => {
        try {
            const {data} = await axios.get(`${backendUrl}/api/auth/is-auth`, { withCredentials: true });
            if(data.success) {
                setIsLoggedIn(true);
                getUserData();
            }
        } catch (error) {
            console.log(error)
            setIsLoggedIn(false);
            setUserData(false);
        }
    }

    const getUserData = async() => {
        try {
            const { data } = await axios.get(`${backendUrl}/api/user/data`, { withCredentials: true });
            data.success ? setUserData(data.userData) : toast.error(data.error);
        } catch (error) {
            console.log(error)
            toast.error(error.response?.data?.error || "Failed to fetch user data");
        }
    }

    useEffect(() => {
        getAuthState();
    }, [])

    const value = {
        backendUrl,
        isLoggedIn,
        setIsLoggedIn,
        userData,
        setUserData,
        getUserData
    }

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    );
}