import React, { useEffect, useState } from "react";
import DashboardNavbar from "../components/dashboardNavbar";
import DashboardBody from "../components/dashboardBody";
import AccountStatus from "../components/dashBoardAccDetail";
import QuickTransfer from "../components/dashboardQuickTransfer";
import DashboardCard from "../components/dashboardCard";
import { useSelector } from "react-redux";
import api from "../api/api.js";

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);

  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState(0);
  const [notificationCount, setNotificationCount] = useState(0);
  const [notificationMessage, setNotificationMessage] = useState("");

  async function getMyAccount(e) {
    try {
      const response = await api.get("/api/accounts/me");
      setAccount(response.data.account);
      setBalance(response.data.balance);
    } catch (error) {
      if (error.response?.status === 404) {
        try {
          await api.post("/api/accounts");

          const response = await api.get("/api/accounts/me");

          setAccount(response.data.account);
          setBalance(response.data.balance);
        } catch (createError) {
          console.log(
            "Error while creating account",
            createError.response?.data || createError.message,
          );
        }
      } else {
        console.log(
          "Error while fetching account",
          error.response?.data || error.message,
        );
      }
    }
  }

  useEffect(() => {
    getMyAccount();
  }, []);

  async function handleTransferSuccess() {
    setNotificationCount(1);
    setNotificationMessage(
      "Transaction completed successfully. Email sent to receiver account",
    );

    await getMyAccount();
  }

  return (
    <div className='bg-[url("/dashboard-bg.jpeg")] bg-slate-950 min-h-screen min-h-dvh w-full bg-center bg-cover lg:bg-fixed px-3 pt-3 pb-10 sm:px-5 sm:pt-5 sm:pb-20 [overflow-wrap:anywhere]'>
      <DashboardNavbar
        notificationCount={notificationCount}
        notificationMessage={notificationMessage}
      />

      <main className="mx-auto mt-5 sm:mt-8 max-w-[1640px]">
        <DashboardBody user={user} />
        <div className="mt-5 sm:mt-8 grid gap-5 xl:gap-8 grid-cols-1 md:grid-cols-2 xl:grid-cols-[1fr_1fr_0.66fr]">
          <DashboardCard account={account} balance={balance} />
          <QuickTransfer
            account={account}
            onTransferSuccess={handleTransferSuccess}
          />
          <AccountStatus />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
