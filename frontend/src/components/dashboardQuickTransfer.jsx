import React, { useState } from "react";
import { FaPaperPlane, FaUser, FaLock } from "react-icons/fa";
import api from "../api/api.js";

const QuickTransfer = ({ account, onTransferSuccess }) => {
  const [toAccount, setToAccount] = useState("");
  const [amount, setAmount] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fromAccount = account?._id;

  async function handleTransfer(e) {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!fromAccount) {
      setError("Your account is still loading. Please wait.");
      return;
    }

    if (!toAccount.trim()) {
      setError("Please enter receiver account number.");
      return;
    }

    if (!amount) {
      setError("Please enter amount.");
      return;
    }

    if (Number(amount) <= 0) {
      setError("Amount must be greater than 0.");
      return;
    }

    if (toAccount.trim() === fromAccount) {
      setError("You cannot transfer money to your own account.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/api/transactions/", {
        fromAccount: fromAccount,
        toAccount: toAccount.trim(),
        amount: Number(amount),
        idempotencykey: `${Date.now()}-${Math.random()}`,
      });

      setMessage(response.data.message || "Transaction completed successfully");

      setToAccount("");
      setAmount("");

      await onTransferSuccess();
    } catch (error) {
      console.log("Transfer Error:", error.response?.data || error.message);

      setError(error.response?.data?.message || "Transaction failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="w-full min-w-0 bg-[#020817]/90 rounded-4xl p-4 sm:p-6 lg:px-8
border border-blue-400/40 backdrop-blur-xl shadow-[0_0_10px_rgba(37,99,235,0.35)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h2 className="flex gap-3 items-center text-white text-2xl lg:text-3xl font-serif">
          <FaPaperPlane className="text-cyan-400" />
          Quick Transfer
        </h2>
        <div className="hidden lg:flex gap-2 items-center text-gray-400 font-serif">
          <FaLock size={14} /> Secure and Encrypted
        </div>
      </div>
      <form onSubmit={handleTransfer}>
        <label
          htmlFor="receiver"
          className="block text-white text-lg font-serif mb-2"
        >
          Account Number
        </label>
        <div
          className="w-full h-12 flex items-center gap-3 px-4 rounded-xl
bg-[#0b1733]
            border border-blue-400/25
            focus-within:border-cyan-400
            transition-all duration-300
          "
        >
          <input
            type="text"
            id="receiver"
            placeholder="Receiver account number"
            className="
              min-w-0 flex-1 bg-transparent outline-none
              text-white placeholder:text-slate-400
              font-serif
            "
            value={toAccount}
            onChange={(e) => setToAccount(e.target.value)}
          />

          <FaUser className="text-slate-400" />
        </div>

        <label
          htmlFor="amount"
          className="block text-white text-lg font-serif mt-4 mb-2"
        >
          Enter Amount
        </label>

        <div
          className="
            w-full h-12 
            flex items-center gap-3
            px-4
            rounded-xl
            bg-[#0b1733]
            border border-blue-400/25
            focus-within:border-cyan-400
            transition-all duration-300
          "
        >
          <input
            type="text"
            id="amount"
            inputMode="numeric"
            placeholder="Enter Amount"
            className="
              min-w-0 flex-1 bg-transparent outline-none
              text-white placeholder:text-slate-400
              font-serif
            "
            value={amount}
            onChange={(e) => {
              const value = e.target.value;
              if (/^\d*$/.test(value)) {
                setAmount(value);
              }
            }}
          />

          <span className="text-cyan-400 font-serif font-semibold">Pkr</span>
        </div>

        {error && <p className="text-red-400 font-serif mt-2">{error}</p>}

        {message && <p className="text-cyan-300 font-serif mt-2">{message}</p>}

        <button
          type="submit"
          disabled={loading}
          className="
          w-full h-12
          mt-5
          rounded-xl
         bg-blue-800
         hover:bg-blue-700
         text-white font-serif text-lg
          flex items-center justify-center gap-2
          shadow-[0_0_18px_rgba(37,99,235,0.55)]
          transition-all duration-300
          disabled:opacity-60
        "
        >
          {loading ? "Sending..." : "Send Money"}
          <FaPaperPlane size={16} />
        </button>
      </form>
    </div>
  );
};

export default QuickTransfer;
