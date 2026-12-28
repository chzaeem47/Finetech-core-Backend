import React from "react";
import AccountUserCard from "./accountUserCard";

const AccountsList = ({ accounts }) => {
  return (
    <div className="mx-auto mt-6 max-w-[1720px]">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 min-[1400px]:grid-cols-4 gap-5 xl:gap-8">
        {accounts.map((account) => (
          <AccountUserCard key={account._id} account={account} />
        ))}
      </div>
    </div>
  );
};

export default AccountsList;
