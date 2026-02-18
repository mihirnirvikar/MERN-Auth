import { useContext } from "react";
import { AppContext } from "../context/AppContext.jsx";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export const About = () => {
  const { isLoggedIn, userData } = useContext(AppContext);
  console.log(isLoggedIn);
  const navigate = useNavigate();

  useEffect(()=>{
    if(isLoggedIn === false) navigate("/login")
  }, [isLoggedIn])

  if(isLoggedIn === null) return <h1>Checking.....</h1>

  return (
    <>
      {isLoggedIn ? (
        <div className="p-8">
          <h1>
            Hi, I'm {isLoggedIn ? userData?.name : "Guest"}, Lorem ipsum, dolor
            sit amet consectetur adipisicing elit.{" "}
          </h1>
          <p>
            {" "}
            Accusantium adipisci, reiciendis itaque perferendis saepe
            repudiandae. Nam voluptatibus repellendus perferendis rem.
          </p>
        </div>
      ) : ("")
        }
    </>
  );
};
