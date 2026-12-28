import React from "react";
import { FaShieldAlt, FaCheckCircle, FaClock } from "react-icons/fa";

const AccountStatus = () => {
  return (
    <div
      className="
        w-full min-w-0 p-5 lg:p-6 md:col-span-2 xl:col-span-1 flex md:grid md:grid-cols-2 xl:flex flex-col gap-5 justify-between font-serif text-white
        bg-[#020817]/90
        
        rounded-4xl
        border border-blue-400/40
        backdrop-blur-xl
        shadow-[0_0_12px_rgba(37,99,235,0.35)]
      "
    >
      <h2 className="flex items-center gap-3 text-2xl">
        <FaShieldAlt size={28} className="text-cyan-300" />
        Account Status
      </h2>
      <div className="flex items-center gap-2 md:row-start-2 xl:row-auto">
        <div className='bg-[url("/secure-logo.png")] w-[35%] max-w-30 aspect-square shrink-0 bg-cover bg-center rounded-full'></div>
        <div>
          Your account is
          <p className="text-cyan-300 text-xl 2xl:text-2xl font-semibold">
            Secure & Active
          </p>
        </div>
      </div>
      <ul className="space-y-2 text-lg">
        {[
          "Identity Verified",
          "Two-Factor Auth Enabled",
          "No Suspicious Activity",
        ].map((item, i) => (
          <li key={item} className="flex gap-2 items-center">
            <FaCheckCircle className="text-cyan-300 shrink-0" />
            <span className={i === 1 ? "text-blue-400" : ""}>{item}</span>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-3">
        <FaClock className="text-blue-400" />
        <p className="text-slate-300">
          Last login:
          <span className="text-blue-400 ml-2">May 20, 2025, 09:12 AM</span>
        </p>
      </div>
    </div>
  );
};

export default AccountStatus;
