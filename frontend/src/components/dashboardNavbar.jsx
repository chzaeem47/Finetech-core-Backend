import React, { useState } from "react";
import { IoIosNotifications } from "react-icons/io";
import { FaUserCircle } from "react-icons/fa";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { logout } from "../features/authSlice.js";
import api from "../api/api.js";

const DashboardNavbar = ({ notificationCount, notificationMessage }) => {
  const [openMenu, setOpenMenu] = useState(false);
  const [openNotification, setOpenNotification] = useState(false);

  const { user } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  async function handleLogout() {
    try {
      await api.post("/api/auth/logout");

      dispatch(logout());
      navigate("/");
    } catch (error) {
      console.log("Logout Error:", error);
    }
  }

  const tabs = ["Dashboard", "Accounts", "Transactions", "Initial Funds"];
  return (
    <header className="relative z-50 mx-auto max-w-[1760px] min-h-16 lg:min-h-20 rounded-3xl bg-[#020b1f]/80 backdrop-blur-xl border border-blue-400/20 shadow-[0_0_5px_white] flex flex-wrap items-center justify-between px-2 sm:px-5 gap-x-2">
      <div
        className="flex flex-1 min-w-0 lg:flex-none items-center"
        role="img"
        aria-label="FineTech"
      >
        <div className='bg-[url("/fintech-logo.png")] size-14 xl:size-20 bg-cover bg-center'></div>
        <div className='bg-[url("/fintech-text.png")] w-32 sm:w-44 xl:w-56 2xl:w-70 aspect-[280/44] bg-center bg-cover'></div>
      </div>
      <nav
        aria-label="Main"
        className="order-last w-full grid grid-cols-2 min-[420px]:flex justify-evenly lg:order-none lg:w-auto lg:gap-5 xl:gap-8 2xl:gap-16 lg:self-stretch"
      >
        {tabs.map((label) => {
          const route =
            label === "Initial Funds" ? null : "/" + label.toLowerCase();
          const active = location.pathname === route;
          return (
            <button
              key={label}
              type="button"
              aria-current={active ? "page" : undefined}
              onClick={route ? () => navigate(route) : undefined}
              className={`relative min-h-11 font-serif text-base sm:text-lg xl:text-xl 2xl:text-2xl transition-all duration-300 ${active ? "text-cyan-300" : "text-white"}`}
            >
              {label}
              {active && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 lg:w-full h-[2px] rounded-full bg-cyan-500 shadow-[0_0_10px_5px_rgba(29,78,216,0.9)]" />
              )}
            </button>
          );
        })}
      </nav>
      <div className="flex items-center sm:gap-3 xl:gap-6">
        <button
          type="button"
          aria-label="Notifications"
          aria-expanded={openNotification}
          className="relative size-11 grid place-items-center text-white"
          onClick={() => {
            setOpenMenu(false);
            setOpenNotification(!openNotification);
          }}
        >
          <IoIosNotifications className="text-3xl xl:text-4xl" />
          {notificationCount > 0 && (
            <span className="absolute top-0 right-0 bg-red-600 text-white text-xs size-5 rounded-full grid place-items-center">
              {notificationCount}
            </span>
          )}
        </button>
        {openNotification && (
          <div className="absolute top-full mt-2 right-0 w-80 max-w-full bg-[#020817] border border-cyan-400/40 rounded-2xl p-4 shadow-[0_0_15px_rgba(37,99,235,0.5)] text-white font-serif">
            {notificationMessage || "No new notifications"}
          </div>
        )}
        <button
          type="button"
          aria-label="Profile menu"
          aria-expanded={openMenu}
          onClick={() => {
            setOpenNotification(false);
            setOpenMenu(!openMenu);
          }}
          className="min-h-11 flex items-center text-left sm:gap-2"
        >
          <FaUserCircle className="text-white text-3xl sm:text-4xl xl:text-5xl" />
          <span className="hidden sm:block w-28 2xl:w-43 text-cyan-400 text-[15px]">
            <span className="block text-white font-serif text-xl 2xl:text-2xl truncate">
              {user?.name || "User"}
            </span>
            Premium
          </span>
          <MdOutlineKeyboardArrowDown className="text-gray-400 text-xl sm:text-3xl" />
        </button>
        {openMenu && (
          <div className="absolute top-full mt-2 right-0 max-w-full w-48 bg-[#020817] rounded-2xl p-3 shadow-[0_0_10px_red]">
            <p className="sm:hidden text-white font-serif mb-2">
              {user?.name || "User"}
            </p>
            <button
              type="button"
              onClick={handleLogout}
              className="w-full min-h-11 rounded-xl bg-red-600 text-white font-serif hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
export default DashboardNavbar;
