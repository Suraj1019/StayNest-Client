import React, { useState } from "react";
import CrossIcon from "../Assets/CrossIcon";
import Loader from "./Loader";
import ImagePopup from "./ImgagePopup";

const PhotoGallery = ({ place, setShowAllPhotos, showLoader }) => {
  const [showImg, setShowImg] = useState(false);
  const [imgId, setImgId] = useState("");

  const onImgClick = (imgId) => {
    setImgId(imgId);
    setShowImg(true);
  };

  /*
    Type scale used below (mobile → sm → lg):
      gallery title  text-xl → text-2xl → text-3xl
    Grid: 2 columns on mobile, 3 from md; tiles get taller as the screen grows.
  */
  return (
    <div className="bg-white w-full flex flex-col items-center pt-4 sm:pt-6">
      <div className="flex justify-between items-start gap-3 w-full py-3 sm:py-4 px-4 sm:px-0">
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold break-words min-w-0">
          {place.title}
        </h3>
        <button
          className="flex items-center gap-1 shrink-0 rounded-full bg-gray-200 p-2 text-gray-700 shadow-md transition hover:bg-gray-500"
          onClick={() => {
            setShowAllPhotos(false);
          }}
          aria-label="Close gallery"
        >
          <CrossIcon />
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-1.5 sm:gap-2 mt-2 w-full">
        {place?.photos?.map((photo, index) => (
          <div
            key={index}
            className="w-full h-[25vh] sm:h-[30vh] lg:h-[35vh] cursor-pointer"
            onClick={() => onImgClick(photo)}
          >
            <img
              src={photo}
              alt={`Place ${index + 1}`}
              className="object-cover h-full w-full rounded-lg"
            />
          </div>
        ))}
      </div>
      {showLoader && <Loader />}
      {showImg && imgId && <ImagePopup imgId={imgId} setShowImg={setShowImg} />}
    </div>
  );
};

export default PhotoGallery;
