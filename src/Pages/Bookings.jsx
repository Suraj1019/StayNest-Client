import React, { useContext, useEffect, useState } from "react";
import AccountNav from "../Components/AccountNav";
import { UserContext } from "../App";
import { getBookings } from "../Services/apis";
import { Link } from "react-router-dom";
import Loader from "../Components/Loader";
import { toast } from "react-toastify";
import MoonIcon from "../Assets/MoonIcon";
import CalenderIcon from "../Assets/CalenderIcon";
import WalletIcon from "../Assets/WalletIcon";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [showLoader, setShowLoader] = useState(false);
  const { user } = useContext(UserContext);

  const getNights = (checkIn, checkOut) => {
    const day = new Date(checkOut).getTime() - new Date(checkIn).getTime();
    return day / (1000 * 60 * 60 * 24);
  };
  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

  useEffect(() => {
    const GetPlaces = async () => {
      try {
        setShowLoader(true);
        const resp = await getBookings(user?.userId);
        setBookings(resp.data.data);
      } catch (error) {
        toast.error(
          error?.response?.data?.message ||
            error.message ||
            "Something went wrong. Please try again.",
        );
      }
      setShowLoader(false);
    };
    user?.userId && GetPlaces();
  }, [user?.userId]);

  /*
    Type scale used below (mobile → sm → lg):
      booking title  text-lg → text-xl   → text-2xl
      dates / nights text-xs → text-sm   → text-base
      total price    text-base → text-lg → text-xl
      empty message  text-base → text-lg
  */
  return (
    <div>
      <AccountNav />
      {bookings?.length > 0 ? (
        <div className="mt-4 flex flex-col gap-4 sm:gap-6">
          {bookings.map((booking) => {
            return (
              <Link
                to={`/account/bookings/${booking.placeId}/${booking._id}`}
                key={booking._id}
                className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 lg:gap-8 bg-gray-300 p-3 sm:p-4 rounded-2xl cursor-pointer"
              >
                {/* Photo: full-width banner on mobile, fixed square from sm up */}
                <div className="flex w-full h-44 sm:w-32 sm:h-32 md:w-40 md:h-40 shrink-0 bg-gray-300 rounded-md overflow-hidden">
                  {booking.photos.length > 0 && (
                    <img
                      src={booking.photos[0]}
                      alt="place-img"
                      className="object-cover w-full h-full rounded-md"
                    />
                  )}
                </div>

                <div className="flex flex-col gap-2 sm:gap-3 flex-1 min-w-0">
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold break-words">
                    {booking.title}
                  </h2>

                  <div className="text-gray-500 flex flex-wrap items-center text-xs sm:text-sm lg:text-base font-semibold gap-x-2 gap-y-1 sm:gap-x-1 sm:gap-y-2">
                    {/* Nights get their own line on mobile, dates sit together below */}
                    <div className="flex gap-1 w-full sm:w-auto">
                      <MoonIcon />
                      <span>
                        {getNights(booking.checkIn, booking.checkOut)} nights
                        <span className="hidden sm:inline"> |</span>
                      </span>
                    </div>
                    <div className="flex gap-1 whitespace-nowrap">
                      <CalenderIcon />
                      <p>{formatDate(booking.checkIn)}</p>
                    </div>
                    &rarr;
                    <div className="flex gap-1 whitespace-nowrap">
                      <CalenderIcon />
                      <p>{formatDate(booking.checkOut)}</p>
                    </div>
                  </div>

                  <div className="flex flex-row items-center gap-1">
                    <WalletIcon />
                    <p className="text-base sm:text-lg lg:text-xl font-semibold">
                      Total Price: ₹{booking.price}{" "}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="flex items-center flex-col mt-10 sm:mt-16">
          <p className="text-base sm:text-lg font-semibold">
            No bookings found.
          </p>
        </div>
      )}
      {showLoader && <Loader />}
    </div>
  );
};

export default Bookings;
