import React from "react";

const Loader = () => {
  return (
    <div className="fixed inset-0 z-50 bg-[#808080BF] flex justify-center items-center">
      <div className="h-12 w-12 sm:h-16 sm:w-16 md:h-20 md:w-20 lg:h-24 lg:w-24 border-4 sm:border-[5px] border-primary border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
};

export default Loader;
