import React, { useState } from "react";
import {
  Clock3,
  Building2,
  Home,
  TimerReset,
  Briefcase,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";

export default function HybridWorkCalculator() {
  const TOTAL_WORK_MINUTES = 9 * 60 + 30;
  const BUFFER_MINUTES = 10;

  const [clockMode, setClockMode] = useState("12h");

  // Default values
  const [entryHour, setEntryHour] = useState("10");
  const [entryMinute, setEntryMinute] = useState("00");
  const [entryPeriod, setEntryPeriod] = useState("AM");

  const [exitHour, setExitHour] = useState("03");
  const [exitMinute, setExitMinute] = useState("00");
  const [exitPeriod, setExitPeriod] = useState("PM");

  const [entry24, setEntry24] = useState("10:00");
  const [exit24, setExit24] = useState("15:00");

  const [result, setResult] = useState(null);

  const convert12hToMinutes = (hour, minute, period) => {
    let hrs = parseInt(hour);

    if (period === "PM" && hrs !== 12) hrs += 12;
    if (period === "AM" && hrs === 12) hrs = 0;

    return hrs * 60 + parseInt(minute);
  };

  const convert24hToMinutes = (time) => {
    const [hrs, mins] = time.split(":").map(Number);
    return hrs * 60 + mins;
  };

  const formatTime12h = (minutes) => {
    let hrs = Math.floor(minutes / 60) % 24;
    const mins = minutes % 60;

    const period = hrs >= 12 ? "PM" : "AM";

    hrs = hrs % 12;
    if (hrs === 0) hrs = 12;

    return `${hrs}:${mins.toString().padStart(2, "0")} ${period}`;
  };

  const formatTime24h = (minutes) => {
    const hrs = Math.floor(minutes / 60) % 24;
    const mins = minutes % 60;

    return `${hrs.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}`;
  };

  const formatDuration = (minutes) => {
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;

    return `${hrs}h ${mins}m`;
  };

  const calculateWFH = () => {
    let entry;
    let exit;

    if (clockMode === "12h") {
      entry = convert12hToMinutes(
        entryHour,
        entryMinute,
        entryPeriod
      );

      exit = convert12hToMinutes(
        exitHour,
        exitMinute,
        exitPeriod
      );
    } else {
      entry = convert24hToMinutes(entry24);
      exit = convert24hToMinutes(exit24);
    }

    if (exit <= entry) {
      alert("Exit time should be greater than entry time");
      return;
    }

    const officeDuration = exit - entry;

    if (officeDuration < 210) {
      alert("Minimum office stay should be 3h 30m");
      return;
    }

    const remainingMinutes =
      TOTAL_WORK_MINUTES - officeDuration;

    if (remainingMinutes <= 0) {
      setResult({
        officeHours: officeDuration,
        wfhFrom: "No WFH Needed",
        wfhTo: "Target Completed",
        remaining: 0,
      });

      return;
    }

    const wfhStart = exit + BUFFER_MINUTES;
    const wfhEnd = wfhStart + remainingMinutes;

    setResult({
      officeHours: officeDuration,
      wfhFrom:
        clockMode === "12h"
          ? formatTime12h(wfhStart)
          : formatTime24h(wfhStart),

      wfhTo:
        clockMode === "12h"
          ? formatTime12h(wfhEnd)
          : formatTime24h(wfhEnd),

      remaining: remainingMinutes,
    });
  };

  const render12hPicker = (
    hour,
    setHour,
    minute,
    setMinute,
    period,
    setPeriod
  ) => (
    <div className="grid grid-cols-3 gap-2">
      <select
        value={hour}
        onChange={(e) => setHour(e.target.value)}
        className="bg-white/10 border border-white/20 rounded-xl p-3 text-white"
      >
        {Array.from({ length: 12 }, (_, i) => {
          const value = String(i + 1).padStart(2, "0");

          return (
            <option key={value} value={value} className="text-black">
              {value}
            </option>
          );
        })}
      </select>

      <select
        value={minute}
        onChange={(e) => setMinute(e.target.value)}
        className="bg-white/10 border border-white/20 rounded-xl p-3 text-white"
      >
        {Array.from({ length: 60 }, (_, i) => {
          const value = String(i).padStart(2, "0");

          return (
            <option key={value} value={value} className="text-black">
              {value}
            </option>
          );
        })}
      </select>

      <select
        value={period}
        onChange={(e) => setPeriod(e.target.value)}
        className="bg-white/10 border border-white/20 rounded-xl p-3 text-white"
      >
        <option value="AM" className="text-black">
          AM
        </option>

        <option value="PM" className="text-black">
          PM
        </option>
      </select>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-slate-900 to-black flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6 text-white">

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-indigo-500 flex items-center justify-center shadow-lg mb-4">
            <Briefcase size={30} />
          </div>

          <h1 className="text-2xl font-bold">
            Hybrid Work Calculator
          </h1>

          <p className="text-sm text-gray-300 mt-1">
            Smart WFH timing calculator
          </p>
          <p className="text-sm text-gray-300 mt-1">
            For Infosian
          </p>
        </div>

        {/* Clock Toggle */}
        <div className="flex items-center justify-between bg-white/10 border border-white/20 rounded-2xl p-4 mb-4">
          <div>
            <p className="font-semibold">
              Clock Mode
            </p>

            <p className="text-xs text-gray-400">
              Switch between 12h & 24h
            </p>
          </div>

          <button
            onClick={() =>
              setClockMode(
                clockMode === "12h" ? "24h" : "12h"
              )
            }
            className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded-xl transition-all"
          >
            {clockMode === "12h" ? (
              <ToggleRight />
            ) : (
              <ToggleLeft />
            )}

            <span>{clockMode}</span>
          </button>
        </div>

        {/* Entry Time */}
        <div className="mb-5">
          <label className="flex items-center gap-2 mb-2 text-sm font-medium">
            <Building2 size={18} />
            Office Entry Time
          </label>

          {clockMode === "12h" ? (
            render12hPicker(
              entryHour,
              setEntryHour,
              entryMinute,
              setEntryMinute,
              entryPeriod,
              setEntryPeriod
            )
          ) : (
            <input
              type="time"
              value={entry24}
              onChange={(e) => setEntry24(e.target.value)}
              className="w-full p-4 rounded-2xl bg-white/10 border border-white/20"
            />
          )}
        </div>

        {/* Exit Time */}
        <div className="mb-5">
          <label className="flex items-center gap-2 mb-2 text-sm font-medium">
            <Clock3 size={18} />
            Office Exit Time
          </label>

          {clockMode === "12h" ? (
            render12hPicker(
              exitHour,
              setExitHour,
              exitMinute,
              setExitMinute,
              exitPeriod,
              setExitPeriod
            )
          ) : (
            <input
              type="time"
              value={exit24}
              onChange={(e) => setExit24(e.target.value)}
              className="w-full p-4 rounded-2xl bg-white/10 border border-white/20"
            />
          )}
        </div>

        {/* Button */}
        <button
          onClick={calculateWFH}
          className="w-full bg-indigo-500 hover:bg-indigo-600 transition-all duration-300 rounded-2xl py-4 font-semibold text-lg shadow-lg"
        >
          Calculate WFH Timing
        </button>

        {/* Result */}
        {result && (
          <div className="mt-6 bg-white/10 border border-white/20 rounded-3xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <TimerReset className="text-indigo-300" />

              <h2 className="text-xl font-semibold">
                Result
              </h2>
            </div>

            <div className="space-y-4">
              <div className="bg-black/20 rounded-2xl p-4">
                <p className="text-gray-300 text-sm">
                  Office Duration
                </p>

                <p className="text-xl font-bold">
                  {formatDuration(result.officeHours)}
                </p>
              </div>

              <div className="bg-black/20 rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Home size={18} />
                  <p className="font-medium">
                    Apply WFH
                  </p>
                </div>

                <div className="flex justify-between items-center mt-3">
                  <div>
                    <p className="text-gray-400 text-sm">
                      From
                    </p>

                    <p className="font-bold text-lg">
                      {result.wfhFrom}
                    </p>
                  </div>

                  <div className="text-gray-500 text-2xl">
                    →
                  </div>

                  <div className="text-right">
                    <p className="text-gray-400 text-sm">
                      To
                    </p>

                    <p className="font-bold text-lg">
                      {result.wfhTo}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-500/20 border border-indigo-400/20 rounded-2xl p-4 text-center">
                <p className="text-sm text-gray-300">
                  Remaining Work Duration
                </p>

                <p className="text-2xl font-bold mt-1">
                  {formatDuration(result.remaining)}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-5 text-center text-xs text-gray-400">
          Mandatory Work Duration: 9h 30m
        </div>
      </div>
    </div>
  );
}