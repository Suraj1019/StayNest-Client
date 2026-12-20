import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../App";
import { getPlacesByUserId } from "../Services/apis";
import AccountNav from "../Components/AccountNav";
import Loader from "../Components/Loader";
import { toast } from "react-toastify";
import PlusIcon from "../Assets/PlusIcon";
import EditIcon from "../Assets/EditIcon";

const PlacesPage = () => {
  const [places, setPlaces] = useState([]);
  const { user } = useContext(UserContext);
  const [showLoader, setShowLoader] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const GetPlaces = async () => {
      try {
        setShowLoader(true);
        const resp = await getPlacesByUserId(user?.userId);
        setPlaces(resp.data.data);
      } catch (error) {
        toast.error(
          error?.response?.data?.message ||
            error.message ||
            "Something went wrong. Please try again.",
        );
      } finally {
        setShowLoader(false);
      }
    };
    user?.userId && GetPlaces();
  }, [user?.userId]);

  /*
    Type scale used below (mobile → sm → lg):
      place title      text-lg → text-xl   → text-2xl
      description      text-xs → text-sm   → text-base
      add-place button text-sm → text-base
      empty message    text-base → text-lg
  */
  return (
    <div>
      <AccountNav />
      <div className="text-center">
        <Link
          to={"/account/places/new"}
          className="bg-primary px-4 py-1.5 sm:px-6 sm:py-2 rounded-full inline-flex items-center text-white gap-1 text-sm sm:text-base font-semibold"
        >
          <PlusIcon />
          <span>Add New Place</span>
        </Link>
      </div>
      {places?.length > 0 ? (
        <div className="mt-4 flex flex-col gap-4 sm:gap-6 ">
          {places.map((place) => {
            return (
              <Link
                to={"/place/" + place._id}
                key={place._id}
                className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 lg:gap-6 bg-gray-300 p-3 sm:p-4 rounded-2xl cursor-pointer"
              >
                {/* Photo: full-width banner on mobile, fixed square from sm up */}
                <div className="flex w-full h-44 sm:w-32 sm:h-32 md:w-40 md:h-40 shrink-0 bg-gray-300 rounded-md overflow-hidden">
                  {place.photos.length > 0 && (
                    <img
                      src={place.photos[0]}
                      alt="place-img"
                      className="object-cover w-full h-full rounded-md"
                    />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold break-words min-w-0">
                      {place.title}
                    </h2>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        navigate(`/account/places/${place._id}`);
                      }}
                      className="shrink-0 cursor-pointer p-1"
                      aria-label={`Edit ${place.title}`}
                    >
                      <EditIcon />
                    </button>
                  </div>
                  <div className="text-xs sm:text-sm lg:text-base mt-1 sm:mt-2 font-semibold break-words">
                    {place.description.length > 1000 ? (
                      <div>
                        {place.description.slice(0, 1000)}...
                        <button
                          type="button"
                          className="text-primary font-bold"
                        >
                          more
                        </button>
                      </div>
                    ) : (
                      place.description
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="flex items-center flex-col mt-10 sm:mt-16">
          <p className="text-base sm:text-lg font-semibold">
            No accomodations found.
          </p>
        </div>
      )}
      {showLoader && <Loader />}
    </div>
  );
};

export default PlacesPage;
