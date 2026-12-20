import React, { useContext } from "react";
import { UserContext } from "../App";
import { useNavigate } from "react-router-dom";
import AccountNav from "../Components/AccountNav";
import { toast } from "react-toastify";

const ProfilePage = () => {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    setUser();
    toast.success("Logged Out");
    navigate("/login");
  };
  return (
    <div>
      <AccountNav />
      <div className="flex items-center flex-col mt-10 sm:mt-16 ">
        <p className="font-semibold text-sm sm:text-base lg:text-lg text-center break-words max-w-full">
          Logged in as {user?.name}{" "}
          <span className="break-all">({user?.email})</span>
        </p>
        <button
          className="mt-3 sm:mt-4 primary w-full max-w-xs sm:max-w-sm text-sm sm:text-base"
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default ProfilePage;
