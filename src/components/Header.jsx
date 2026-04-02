import React from "react";
import { HiMiniCurrencyDollar } from "react-icons/hi2";
import { HiCurrencyRupee } from "react-icons/hi2";
import { HiMiniCurrencyEuro } from "react-icons/hi2";
import { HiMiniCurrencyPound } from "react-icons/hi2";

const Header = () => {
  return (
    <>
      <div className="header-sheen sticky top-0 z-20 border-b border-white/10 bg-slate-950/80 px-4 py-4 text-center text-white backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-center gap-3 text-lg font-semibold tracking-[0.28em] sm:text-2xl">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 shadow-lg shadow-cyan-500/10 animate-float">
            <HiCurrencyRupee className="text-cyan-300" />
          </span>
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 shadow-lg shadow-cyan-500/10 animate-pulse-slow">
            <HiMiniCurrencyDollar className="text-sky-300" />
          </span>
          <span className="font-bold text-white">Currency Convertor</span>
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 shadow-lg shadow-cyan-500/10 animate-pulse-slow">
            <HiMiniCurrencyEuro className="text-cyan-200" />
          </span>
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 shadow-lg shadow-cyan-500/10 animate-float">
            <HiMiniCurrencyPound className="text-sky-200" />
          </span>
        </div>
      </div>
    </>
  );
};

export default Header;