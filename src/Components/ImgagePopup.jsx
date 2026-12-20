import React from "react";
import CrossIcon from "../Assets/CrossIcon";

const ImagePopup = ({ imgId, setShowImg }) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-200/95 p-2 sm:p-6 lg:p-10"
      onClick={() => setShowImg(false)}
    >
      <button
        type="button"
        onClick={() => setShowImg(false)}
        className="absolute right-2 top-2 sm:right-4 sm:top-4 z-10 rounded-full bg-white p-1.5 sm:p-2 text-gray-700 shadow-md transition hover:bg-gray-200"
        aria-label="Close image popup"
      >
        <CrossIcon />
      </button>

      {/* Image scales down to fit any screen; clicking it doesn't close the popup */}
      <img
        src={imgId}
        alt="Place"
        className="max-h-full max-w-full object-contain rounded-md sm:rounded-lg"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
};

export default ImagePopup;
