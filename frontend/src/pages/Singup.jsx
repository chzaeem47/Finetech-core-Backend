import React from "react";
import LoginButtons from "../components/loginButtons";

const Singup = () => {
  return (
    <div
      className=' w-full min-h-screen min-h-dvh bg-slate-950 px-3 py-5 sm:py-10 [overflow-wrap:anywhere] bg-cover bg-center bg-[url("/bg-login.jpeg")]
    flex content-center justify-center items-center'
    >
      <LoginButtons mode="signup" />
    </div>
  );
};

export default Singup;
