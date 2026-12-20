import React from "react";
import Header from "./Components/Header";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="py-4 px-4 sm:px-8 flex flex-col min-h-screen ">
      <Header />
      <Outlet />
    </div>
  );
};

export default Layout;
