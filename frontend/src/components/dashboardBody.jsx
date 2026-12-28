import React from "react";
const DashboardBody = ({ user }) => {
  return (
    <section
      className="bg-[#020b1f]/85 grid md:grid-cols-2 min-h-48 lg:min-h-60 rounded-3xl border-2
 border-blue-400/40
    backdrop-blur-xl
    shadow-[0_0_20px_rgba(37,99,235,0.35),inset_0_0_25px_rgba(59,130,246,0.18)]"
    >
      <div className="p-5 lg:px-10 lg:py-8 self-center">
        <h1 className="text-white font-serif text-2xl sm:text-3xl lg:text-4xl">
          Have a Nice Day{" "}
          <span className="text-cyan-400">{user?.name || "User"}</span>
        </h1>

        <span className="text-cyan-400 font-serif block mt-1 sm:text-xl">
          Welcome to FineTech Banking
        </span>
        <span className="text-white font-sans hidden sm:block mt-5">
          Here&apos;s what&apos;s happening with your finance today
        </span>

        <button
          className="w-38 min-h-11 rounded-full bg-[#013cbe] text-white border 
    text-[17px] font-serif
    border-white
    shadow-[0_0_15px_rgba(37,99,235,0.5)]
    hover:bg-[#052147]
    hover:shadow-[0_0_20px_rgba(37,99,235,0.8)]
    transition-all duration-300
    block mt-4"
        >
          Explore Banking
        </button>
      </div>

      <div
        className='bg-[url("/dashboard-side.png")]
    hidden md:block min-h-48 bg-cover bg-center rounded-3xl'
      ></div>
    </section>
  );
};
export default DashboardBody;
