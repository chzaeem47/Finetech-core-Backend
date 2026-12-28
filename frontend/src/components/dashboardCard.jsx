import React, { useState } from "react";
import { IoCopyOutline } from "react-icons/io5";

const DashboardCard = ({ account, balance }) => {
  const [copied, setCopied] = useState(false);
  const fullAccountNumber = account?._id || "";

  const hiddenAccountNumber = fullAccountNumber
    ? `•••• •••• •••• ${fullAccountNumber.slice(-5)}`
    : "No Account Found";

  async function handleCopy() {
    try {
      if (!fullAccountNumber) {
        return;
      }
      await navigator.clipboard.writeText(fullAccountNumber);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 1500);
    } catch (error) {
      console.log("Copy Error:", error);
    }
  }

  return (
    <div className='bg-[url("/card-bg.png")] w-full min-w-0 min-h-60 sm:min-h-80 xl:min-h-93 bg-slate-950 bg-cover bg-center rounded-4xl flex items-stretch'>
      <div className="w-full rounded-4xl flex flex-col justify-center px-5 py-8 sm:pl-[37%] min-[1500px]:pl-[47%] bg-slate-950/45 sm:bg-linear-to-r sm:from-transparent sm:to-slate-950/65 sm:bg-transparent font-serif text-white">
        <h2 className="text-xl lg:text-2xl">Current Balance</h2>
        <p className="font-semibold text-3xl lg:text-4xl">
          {balance}
          <span className="text-green-500"> Pkr</span>
        </p>
        <h2 className="text-xl lg:text-2xl mt-7 mb-2">Account Number</h2>
        <div className="flex items-center justify-between tracking-wide bg-slate-950/90 max-w-72 rounded-2xl pl-3">
          <span>{hiddenAccountNumber}</span>
          <button
            type="button"
            aria-label="Copy account number"
            onClick={handleCopy}
            className="grid size-11 shrink-0 place-items-center"
          >
            <IoCopyOutline size={20} className="text-cyan-300" />
          </button>
        </div>
        <p className="text-cyan-300 min-h-6" role="status">
          {copied && "Copied!"}
        </p>
      </div>
    </div>
  );
};
export default DashboardCard;
