import React, { useEffect, useState } from "react";
import DashboardNavbar from "../components/dashboardNavbar";
import AccountsList from "../components/accountsList";
import api from "../api/api.js";

const Accounts = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchAccounts() {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/accounts");
      setAccounts(response.data.accounts);
    } catch (error) {
      console.log(
        "Fetch accounts error:",
        error.response?.data || error.message,
      );
      setError(error.response?.data?.message || "Failed to fetch accounts");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAccounts();
  }, []);

  return (
    <div className='bg-[url("/dashboard-bg.jpeg")] bg-slate-950 min-h-screen min-h-dvh w-full bg-center bg-cover lg:bg-fixed px-3 pt-3 pb-10 sm:px-5 sm:pt-5 sm:pb-20 [overflow-wrap:anywhere]'>
      <DashboardNavbar notificationCount={0} notificationMessage="" />

      {/* Replaced relative positioning with clean padding wrapper */}
      <div className="max-w-[1720px] mx-auto pt-5 sm:pt-8">
        <div className="bg-[url('/acounts-bg.png')] hidden sm:block w-full h-32 lg:h-48 bg-cover bg-center rounded-3xl"></div>

        <div className="sm:mt-4 w-full max-w-80 h-20 rounded-3xl bg-[#020817]/90 border border-cyan-400/30 flex flex-col justify-center px-6 shadow-[0_0_18px_rgba(37,99,235,0.35)] ">
          <p className="text-slate-400 font-serif">Total Accounts</p>
          <h2 className="text-white text-3xl font-serif relative bottom-1 left-1">
            {accounts.length}
          </h2>
        </div>
      </div>

      {loading && (
        <p className="text-white text-2xl font-serif mt-6">
          Loading accounts...
        </p>
      )}

      {error && <p className="text-red-400 text-xl font-serif mt-6">{error}</p>}

      {!loading && !error && <AccountsList accounts={accounts} />}
    </div>
  );
};

export default Accounts;
