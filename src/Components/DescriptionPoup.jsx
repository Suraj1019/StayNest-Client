import React from "react";
import CrossIcon from "../Assets/CrossIcon";

/*
  Type scale used below (mobile → sm → lg):
    title  text-lg  → text-xl   → text-2xl
    body   text-sm  → text-base
*/
const DescriptionPopup = ({ text, setShowPopup }) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-200/95 px-4 pt-14 pb-4 sm:px-10 sm:pt-16 sm:pb-10"
      onClick={() => setShowPopup(false)}
    >
      <button
        type="button"
        onClick={() => setShowPopup(false)}
        className="absolute right-2 top-2 sm:right-4 sm:top-4 z-10 rounded-full bg-white p-1.5 sm:p-2 text-gray-700 shadow-md transition hover:bg-gray-200"
        aria-label="Close description popup"
      >
        <CrossIcon />
      </button>

      {/* Long descriptions scroll inside the popup instead of running off screen */}
      <div
        className="w-full max-w-2xl max-h-full overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold">
          Description
        </h3>
        <div className="my-2 text-sm sm:text-base font-semibold">
          <p className="break-words whitespace-pre-line">{text}</p>
        </div>
      </div>
    </div>
  );
};

export default DescriptionPopup;
