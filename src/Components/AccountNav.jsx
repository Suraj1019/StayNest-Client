import React from "react";
import { Link, useLocation } from "react-router-dom";
import ProfileIconNew from "../Assets/ProfileIconNew";
import BookingIcon from "../Assets/BookingIcon";
import AccomodationIcon from "../Assets/AccomodationIcon";

const NAV_ITEMS = [
  { key: "profile", to: "/account", label: "My Profile", Icon: ProfileIconNew },
  {
    key: "bookings",
    to: "/account/bookings",
    label: "My Bookings",
    Icon: BookingIcon,
  },
  {
    key: "places",
    to: "/account/places",
    label: "My Accomodations",
    Icon: AccomodationIcon,
  },
];

// Shared pill styles: compact on mobile, roomier from sm and md up
const baseClass =
  "flex items-center gap-1.5 sm:gap-2 rounded-full font-semibold whitespace-nowrap " +
  "py-1.5 px-3 text-xs " +
  "sm:py-2 sm:px-5 sm:text-sm " +
  "md:px-6 md:text-base";

const AccountNav = () => {
  const { pathname } = useLocation();
  let subpage = pathname.split("/")?.[2];
  if (subpage === undefined) {
    subpage = "profile";
  }

  return (
    <nav className="w-full flex flex-wrap justify-center gap-2 mt-6 mb-6 sm:mt-10 sm:mb-8 ">
      {NAV_ITEMS.map(({ key, to, label, Icon }) => (
        <Link
          key={key}
          to={to}
          className={`${baseClass} ${
            subpage === key ? "bg-primary text-white" : "bg-gray-200"
          }`}
        >
          <span className="shrink-0">
            <Icon />
          </span>
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
};

export default AccountNav;
