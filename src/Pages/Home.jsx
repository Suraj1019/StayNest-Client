import React, { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { getPlaces } from "../Services/apis";
import Loader from "../Components/Loader";
import SearchIcon from "../Assets/SearchIcon";

const Home = () => {
  const [places, setPlaces] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [showLoader, setShowLoader] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchPage = async (pageNum, q = "") => {
    try {
      if (pageNum === 1) {
        setShowLoader(true);
      }

      const resp = await getPlaces(q, pageNum);
      const { data, pagination } = resp.data;

      setPlaces((prev) => (pageNum === 1 ? data : [...prev, ...data]));

      setPage(pagination.page);
      setHasMore(pagination.hasNextPage);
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

  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1);
      setHasMore(true);
      fetchPage(1, searchText);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchText]);

  // Infinite scroll
  const fetchNextPage = () => {
    if (!showLoader && hasMore) {
      fetchPage(page + 1, searchText);
    }
  };

  return (
    <div>
      <div className="relative w-full max-w-md mx-auto mt-2">
        <input
          type="text"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="Search Location/Name"
          className="w-full rounded-full border border-gray-300 py-2 pl-4 pr-10 outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
        />

        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
          <SearchIcon />
        </span>
      </div>

      {showLoader ? (
        <Loader />
      ) : places.length === 0 ? (
        <p className="text-center font-semibold mt-16">No places found.</p>
      ) : (
        <InfiniteScroll
          dataLength={places.length}
          next={fetchNextPage}
          hasMore={hasMore}
          loader={
            <div
              className="flex justify-center my-8"
              role="status"
              aria-label="Loading more places"
            >
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
            </div>
          }
          endMessage={
            <p className="text-center text-gray-500 my-10">
              You've seen it all.
            </p>
          }
          style={{ overflow: "visible" }}
        >
          <div className="mt-10 grid gap-x-6 gap-y-10 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {places.map((place) => (
              <Link key={place._id} to={`/place/${place._id}`}>
                <img
                  src={place.photos?.[0]}
                  alt={place.title}
                  className="rounded-2xl aspect-square object-cover w-full bg-gray-500 mb-3"
                />

                <h2 className="text-sm sm:text-base lg:text-lg font-bold truncate">
                  {place.title}
                </h2>

                <h3 className="text-xs sm:text-sm font-semibold truncate">
                  {place.address}
                </h3>

                <p className="mt-1 text-xs sm:text-sm lg:text-base font-semibold">
                  <span className="font-bold">₹{place.price}</span> per night
                </p>
              </Link>
            ))}
          </div>
        </InfiniteScroll>
      )}
    </div>
  );
};

export default Home;
