import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getBookingDetails, getPlace } from "../Services/apis";
import BookingForm from "../Components/BookingForm";
import Loader from "../Components/Loader";
import { toast } from "react-toastify";
import LocationIcon from "../Assets/LocationIcon";
import ImageIcon from "../Assets/ImageIcon";
import MoonIcon from "../Assets/MoonIcon";
import CalenderIcon from "../Assets/CalenderIcon";
import PhotoGallery from "../Components/PhotoGallery";
import DescriptionPopup from "../Components/DescriptionPoup";

const Place = () => {
  const [place, setPlace] = useState([]);
  const [bookingDetails, setBookingDetails] = useState();
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [showPopUp, setShowPopup] = useState(false);
  const { id } = useParams();
  const { bookingId } = useParams();

  const getNights = (checkIn, checkOut) => {
    const day = new Date(checkOut).getTime() - new Date(checkIn).getTime();
    return day / (1000 * 60 * 60 * 24);
  };
  const onDescClick = () => {
    setShowPopup(true);
  };
  const formatTime = (time) => {
    if (!time || !/^\d{1,2}:\d{2}$/.test(time)) return time || "";
    const [h, m] = time.split(":").map(Number);
    const period = h >= 12 ? "PM" : "AM";
    const hour12 = h % 12 || 12;
    return `${hour12}:${String(m).padStart(2, "0")} ${period}`;
  };
  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

  useEffect(() => {
    if (id) {
      const GetPlace = async () => {
        try {
          setShowLoader(true);
          const resp = await getPlace(id);
          setPlace(resp.data.data);
        } catch (error) {
          toast.error(
            error?.response?.data?.message ||
              error?.message ||
              "Something went wrong. Please try again.",
          );
        } finally {
          setShowLoader(false);
        }
      };
      GetPlace();
    }
  }, [id]);

  useEffect(() => {
    if (bookingId) {
      const GetPlace = async () => {
        try {
          setShowLoader(true);
          const resp = await getBookingDetails(bookingId);
          setBookingDetails(resp.data.data);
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
      GetPlace();
    }
  }, [bookingId]);

  if (showAllPhotos) {
    return (
      <PhotoGallery
        place={place}
        setShowAllPhotos={setShowAllPhotos}
        showLoader={showLoader}
      />
    );
  }

  /*
    Type scale used below (mobile → sm → lg):
      page title      text-xl  → text-2xl → text-3xl
      section headings text-lg → text-xl  → text-2xl
      body text       text-sm  → text-base
      small / meta    text-xs  → text-sm  → text-base
  */
  return (
    <div className="flex flex-col items-center w-full px-0 pt-6 pb-8 sm:px-8 md:pt-10 lg:px-16 xl:px-32 xl:pt-12 ">
      {/* Main card */}
      <div className="bg-gray-200 p-4 sm:p-6 rounded-2xl w-full">
        <div className="w-full">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold break-words">
            {place?.title}
          </h1>

          {bookingId && bookingDetails && (
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center bg-white rounded-lg py-4 px-4 sm:px-8 my-4">
              <div className="flex flex-col gap-3">
                <h2 className="text-base sm:text-xl lg:text-2xl font-semibold">
                  Your Booking info
                </h2>
                <div className="text-gray-500 flex flex-wrap items-center text-xs sm:text-sm lg:text-base font-semibold gap-x-1 gap-y-2">
                  <div className="flex gap-1">
                    <MoonIcon />
                    <span>
                      {getNights(
                        bookingDetails?.checkIn,
                        bookingDetails?.checkOut,
                      )}{" "}
                      nights |
                    </span>
                  </div>
                  <div className="flex gap-1">
                    <div className="flex gap-1">
                      <CalenderIcon />
                      <p>{formatDate(bookingDetails.checkIn)}</p>
                    </div>
                    &rarr;
                    <div className="flex gap-1">
                      <CalenderIcon />
                      <p>{formatDate(bookingDetails.checkOut)}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 bg-primary py-1.5 px-4 rounded-lg text-white w-full sm:flex-col sm:justify-center sm:gap-0 sm:py-2 sm:px-6 sm:rounded-xl sm:w-auto">
                <p className="text-xs sm:text-base lg:text-lg font-semibold sm:text-center">
                  Total Price
                </p>
                <p className="text-base sm:text-xl lg:text-2xl font-semibold sm:text-center whitespace-nowrap">
                  ${bookingDetails.price}{" "}
                </p>
              </div>
            </div>
          )}

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              place?.address || "",
            )}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-start gap-1 underline my-2 font-semibold text-xs sm:text-sm lg:text-base break-words"
          >
            <span className="shrink-0">
              <LocationIcon />
            </span>
            <span className="min-w-0">{place?.address}</span>
          </a>
        </div>

        {/* Photo grid: single hero image on mobile, 2fr/1fr mosaic from md up */}
        <div
          className="mt-4 grid gap-2 grid-cols-1 md:grid-cols-[2fr_1fr] h-[40vh] sm:h-[50vh] md:h-[60vh] lg:h-[70vh] w-full rounded-md overflow-hidden relative cursor-pointer"
          onClick={() => setShowAllPhotos(true)}
        >
          <div className="w-full h-full overflow-hidden">
            {place?.photos && place?.photos[0] && (
              <img
                src={place?.photos[0]}
                alt="place-0"
                className="object-cover w-full h-full"
              />
            )}
          </div>
          <div className="hidden md:grid grid-cols-2 gap-2 w-full h-full min-h-0">
            {[1, 2, 3, 4].map(
              (i) =>
                place?.photos &&
                place.photos[i] && (
                  <img
                    key={i}
                    src={place.photos[i]}
                    alt={`place-${i}`}
                    className="object-cover w-full h-full min-h-0"
                  />
                ),
            )}
          </div>
          <button
            className="flex items-center gap-1 absolute bottom-2 right-2 bg-white text-[11px] sm:text-sm font-semibold px-3 sm:px-4 py-1 rounded-xl shadow-sm shadow-black-100"
            onClick={(e) => {
              e.stopPropagation();
              setShowAllPhotos(true);
            }}
          >
            <ImageIcon />
            <span>Show More Photos</span>
          </button>
        </div>

        {/* Description + booking form: stacked on mobile/tablet, side by side on lg */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-start gap-6 lg:gap-4 mt-6 lg:mt-8">
          <div className="flex flex-col gap-4 flex-1 min-w-0">
            <div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold">
                Description
              </h3>
              <div className="my-2 text-sm sm:text-base font-semibold break-words whitespace-pre-line">
                {place?.description?.length > 1000 ? (
                  <div>
                    {`${place?.description?.slice(0, 1000)}... `}
                    <button
                      type="button"
                      className="text-primary font-bold"
                      onClick={() => onDescClick()}
                    >
                      more
                    </button>
                  </div>
                ) : (
                  place?.description
                )}
              </div>
            </div>
          </div>
          <div className="w-full lg:w-auto lg:shrink-0">
            <BookingForm place={place} />
          </div>
        </div>
      </div>

      {/* Check-in / perks card */}
      <div className="bg-gray-200 p-4 sm:p-6 rounded-2xl mt-3 w-full">
        <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold">
          Check in&out times,max guest
        </h3>
        <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4 mt-2 text-sm sm:text-base">
          <p className="font-semibold">
            Check In: {formatTime(place?.checkIn)}
          </p>
          <p className="font-semibold">
            Check Out: {formatTime(place?.checkOut)}
          </p>
          <p className="font-semibold">Max Guests: {place?.maxGuests}</p>
        </div>
        <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold mt-4">
          Perks
        </h3>
        <div className="flex flex-wrap gap-x-6 gap-y-2 sm:justify-between mt-2 text-sm sm:text-base">
          {place?.perks?.map((perk, index) => (
            <p key={index} className="font-semibold capitalize">
              {perk}
            </p>
          ))}
        </div>
      </div>

      <div className="pt-6 mt-3 border-t w-full">
        <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold">
          Extra Info
        </h3>
        <p className="my-2 text-sm sm:text-base break-words whitespace-pre-line">
          {place?.extraInfo}
        </p>
      </div>

      {showLoader && <Loader />}
      {showPopUp && place?.description && (
        <DescriptionPopup
          text={place?.description}
          setShowPopup={setShowPopup}
        />
      )}
    </div>
  );
};

export default Place;
