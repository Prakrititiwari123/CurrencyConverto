import React, { useMemo, useState } from "react";
import CountryData from "../assets/CountryData.json";
import image from "../assets/image.png";
import toast from "react-hot-toast";
import axios from "axios";
import { AiOutlineSwap } from "react-icons/ai";

const Currency = () => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [fromAmt, setFromAmt] = useState("");
  const [toAmt, setToAmt] = useState("");
  const [isConverting, setIsConverting] = useState(false);
  const [isSwapping, setIsSwapping] = useState(false);

  const fromCode = useMemo(() => from.split(" ")[0]?.toLowerCase(), [from]);
  const toCode = useMemo(() => to.split(" ")[0]?.toLowerCase(), [to]);
  const fromCountryCode = useMemo(() => from.split(" ")[1], [from]);
  const toCountryCode = useMemo(() => to.split(" ")[1], [to]);

  const swap = () => {
    setIsSwapping(true);
    const temp = from;
    setFrom(to);
    setTo(temp);
    window.setTimeout(() => setIsSwapping(false), 300);
  };

  const convert = async () => {
    if (!from || !to || !fromAmt) {
      toast.error("Some Fields Missing");
      return;
    }

    setIsConverting(true);
    try {
      const res = await axios.get(
        `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromCode}.json`
      );

      const rate = res.data[fromCode][toCode];
      setToAmt((Number(fromAmt) * rate).toFixed(4));
    } catch (error) {
      toast.error("Conversion failed. Try again.");
    } finally {
      setIsConverting(false);
    }
  };

  return (
    <div
      className="currency-scene min-h-screen w-full bg-center bg-no-repeat bg-cover px-4 py-8 sm:px-6 lg:px-8"
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className="mx-auto mt-10 w-full max-w-4xl rounded-[2rem] border border-white/30 bg-slate-950/60 p-4 shadow-[0_30px_100px_rgba(15,23,42,0.45)] backdrop-blur-xl sm:p-6 lg:mt-16 lg:p-8">
        <div className="mb-6 flex flex-col gap-3 text-white sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.35em] text-cyan-200/80">
              Live conversion
            </p>
            <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
              Currency made more tactile
            </h2>
          </div>
          <div className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-slate-100">
            {from && to
              ? `${fromCode?.toUpperCase()} to ${toCode?.toUpperCase()}`
              : "Choose a pair to begin"}
          </div>
        </div>

        <div className="relative grid gap-5 lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
          <div className="group flex items-center gap-3 rounded-2xl border border-white/15 bg-white/90 px-4 py-3 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
            {from && (
              <img
                src={`https://flagsapi.com/${fromCountryCode}/flat/48.png`}
                alt={`${from} flag`}
                className="h-12 w-12 rounded-full shadow-md transition duration-300 group-hover:scale-110"
              />
            )}
            <select
              name="from"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full bg-transparent p-2 text-lg font-medium text-slate-800 outline-none transition placeholder:text-slate-400"
            >
              <option value="">-Select Country-</option>
              {CountryData.map((country, idx) => (
                <option
                  value={country.CurrencyCode + " " + country.CountryCode}
                  key={idx}
                >
                  {country.CountryName}
                </option>
              ))}
            </select>
          </div>

          {/* <div className="flex items-center justify-center lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2">
            <button
              type="button"
              className={`swap-button inline-flex h-14 w-14 items-center justify-center rounded-full border border-cyan-300/40 bg-cyan-400 text-2xl text-slate-950 shadow-lg shadow-cyan-500/20 transition duration-300 hover:scale-110 hover:bg-cyan-300 focus:outline-none focus:ring-4 focus:ring-cyan-300/30 ${
                isSwapping ? "swap-button-active" : ""
              }`}
              onClick={swap}
            >
              <AiOutlineSwap />
            </button>
          </div> */}

          <div className="group flex items-center gap-3 rounded-2xl border border-white/15 bg-white/90 px-4 py-3 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
            {to && (
              <img
                src={`https://flagsapi.com/${toCountryCode}/flat/48.png`}
                alt={`${to} flag`}
                className="h-12 w-12 rounded-full shadow-md transition duration-300 group-hover:scale-110"
              />
            )}
            <select
              name="to"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full bg-transparent p-2 text-lg font-medium text-slate-800 outline-none transition placeholder:text-slate-400"
            >
              <option value="">-Select Country-</option>
              {CountryData.map((country, idx) => (
                <option
                  value={country.CurrencyCode + " " + country.CountryCode}
                  key={idx}
                >
                  {country.CountryName}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-[auto_1fr] sm:items-center">
          <label
            htmlFor="fromAmt"
            className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-200"
          >
            Amount
          </label>
          <input
            type="text"
            name="fromAmt"
            value={fromAmt}
            onChange={(e) => setFromAmt(e.target.value)}
            placeholder="Enter the Amount to Convert"
            inputMode="decimal"
            className="w-full rounded-2xl border border-white/15 bg-white/95 px-4 py-3 text-lg text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:-translate-y-0.5 focus:border-cyan-300 focus:shadow-[0_0_0_4px_rgba(34,211,238,0.18)]"
          />
        </div>

        <button
          type="button"
          className="group relative mt-6 flex w-full items-center justify-center overflow-hidden rounded-2xl border border-cyan-300/50 bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 px-4 py-3 text-lg font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_rgba(14,165,233,0.35)] disabled:cursor-not-allowed disabled:opacity-70"
          onClick={convert}
          disabled={isConverting}
        >
          <span className={`transition duration-300 ${isConverting ? "opacity-0" : "opacity-100"}`}>
            Convert
          </span>
          <span
            className={`absolute inset-0 flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 transition duration-300 ${
              isConverting ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-slate-950/80" />
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-slate-950/80 [animation-delay:150ms]" />
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-slate-950/80 [animation-delay:300ms]" />
          </span>
        </button>

        <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-white/30 to-transparent" />

        <div className="mt-6 rounded-[1.5rem] border border-white/15 bg-white/10 p-4 text-white shadow-inner shadow-black/10">
          <div className="flex items-center justify-between gap-4">
            <label
              htmlFor="toAmt"
              className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-100/90"
            >
              Converted amount
            </label>
            <span className="text-xs text-slate-300">
              Updates instantly after each conversion
            </span>
          </div>
          <div key={toAmt} className="result-pop mt-3 text-3xl font-semibold tracking-tight text-white">
            {toAmt ? `${toAmt} ${toCode?.toUpperCase()}` : "XXXXXX"}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Currency;