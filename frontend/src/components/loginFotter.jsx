import React from "react";
import { UserRound } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";

const LoginFotter = () => {
  return (
    <div className="mx-auto grid w-full max-w-full col-span-3 grid-cols-3 gap-x-2 sm:gap-x-4">
      <div className="w-full col-span-3 flex items-center gap-4 my-6">
        <div className="flex-1 h-[1px] bg-white/40 "></div>
        <p className="text-white/80 text-sm font-serif whitespace-nowrap ">
          Continue with
        </p>
        <div className="flex-1 h-[1px] bg-white/40 "></div>
      </div>

      <div
        className="
    min-w-0 flex-col min-h-16 sm:flex-row sm:min-h-14 text-xs min-[360px]:text-sm sm:text-base
    rounded-4xl
    bg-slate-1000/50
    border border-white/25
    backdrop-blur-xl
    hover:bg-white/25
    hover:shadow-[0_0_25px_rgba(14,165,233,0.45)]
    transition-all duration-300
    flex items-center justify-center gap-1
    cursor-pointer
    text-white
    font-serif 
    "
      >
        <UserRound size={23} className="relative bottom-[1px]" />
        Username
      </div>

      <div
        className="
    min-w-0 flex-col min-h-16 sm:flex-row sm:min-h-14 text-xs min-[360px]:text-sm sm:text-base
    rounded-4xl
    bg-slate-1000/50
    border border-white/25
    backdrop-blur-xl
    hover:bg-white/25
    hover:shadow-[0_0_25px_rgba(14,165,233,0.45)]
    transition-all duration-300
    flex items-center justify-center gap-1
    cursor-pointer
    text-white
    
    font-serif 
    "
      >
        <FcGoogle size={30} className="" />
        Google
      </div>

      <div
        className="
    min-w-0 flex-col min-h-16 sm:flex-row sm:min-h-14 text-xs min-[360px]:text-sm sm:text-base
    rounded-4xl
    bg-slate-1000/50
    border border-white/25
    backdrop-blur-xl
    hover:bg-white/25
    hover:shadow-[0_0_25px_rgba(14,165,233,0.45)]
    transition-all duration-300
    flex items-center justify-center gap-1
    cursor-pointer
    text-white
    
    font-serif
    "
      >
        <FaApple size={30} className="" />
        Apple
      </div>
    </div>
  );
};

export default LoginFotter;
